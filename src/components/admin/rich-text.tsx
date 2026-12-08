"use client";

import { Mark, Node, mergeAttributes, type Editor } from "@tiptap/core";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import { CharacterCount, Placeholder } from "@tiptap/extensions";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconGrid, IconImage, IconLink, IconList, IconQuote } from "@/components/icons";
import { cn } from "@/lib/utils";

/* ═══════════════════════ Özel düğümler ve işaretler ═══════════════════════ */

export const CALLOUTS = [
  { type: "bilgi", label: "Bilgi kutusu" },
  { type: "tanim", label: "Tanım" },
  { type: "not", label: "Editörün notu" },
  { type: "uyari", label: "Dikkat" },
  { type: "deney", label: "Kendiniz deneyin" },
] as const;

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    callout: {
      setCallout: (type: string) => ReturnType;
      unsetCallout: () => ReturnType;
    };
    figure: {
      insertFigure: (attrs: { src: string; alt: string; caption?: string }) => ReturnType;
    };
    cite: {
      toggleCite: () => ReturnType;
    };
    footnoteRef: {
      insertFootnoteRef: (n: number) => ReturnType;
    };
  }
}

/** <aside data-callout="…"> bilgi kutusu */
const Callout = Node.create({
  name: "callout",
  group: "block",
  content: "block+",
  defining: true,
  addAttributes() {
    return {
      type: {
        default: "bilgi",
        parseHTML: (el) => el.getAttribute("data-callout") ?? "bilgi",
        renderHTML: (attrs) => ({ "data-callout": attrs.type }),
      },
    };
  },
  parseHTML() {
    return [{ tag: "aside[data-callout]" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["aside", mergeAttributes(HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setCallout:
        (type) =>
        ({ editor, commands }) => {
          if (editor.isActive(this.name)) return commands.updateAttributes(this.name, { type });
          return commands.wrapIn(this.name, { type });
        },
      unsetCallout:
        () =>
        ({ commands }) =>
          commands.lift(this.name),
    };
  },
});

/** <figure><img><figcaption>…</figcaption></figure> — numaralı şekil */
const Figure = Node.create({
  name: "figure",
  group: "block",
  content: "inline*",
  marks: "bold italic link",
  draggable: true,
  isolating: true,
  addAttributes() {
    return { src: { default: null }, alt: { default: "" } };
  },
  parseHTML() {
    return [
      {
        tag: "figure",
        contentElement: (dom: HTMLElement) => dom.querySelector("figcaption") ?? document.createElement("figcaption"),
        getAttrs: (dom) => {
          const img = (dom as HTMLElement).querySelector("img");
          if (!img) return false;
          return { src: img.getAttribute("src"), alt: img.getAttribute("alt") ?? "" };
        },
      },
    ];
  },
  renderHTML({ node }) {
    return ["figure", {}, ["img", { src: node.attrs.src, alt: node.attrs.alt }], ["figcaption", {}, 0]];
  },
  addCommands() {
    return {
      insertFigure:
        ({ src, alt, caption }) =>
        ({ commands }) =>
          commands.insertContent({
            type: this.name,
            attrs: { src, alt },
            content: caption ? [{ type: "text", text: caption }] : [],
          }),
    };
  },
});

/** Alıntı kaynağı: <cite> */
const Cite = Mark.create({
  name: "cite",
  parseHTML() {
    return [{ tag: "cite" }];
  },
  renderHTML() {
    return ["cite", 0];
  },
  addCommands() {
    return {
      toggleCite:
        () =>
        ({ commands }) =>
          commands.toggleMark(this.name),
    };
  },
});

/** Dipnot işareti: <sup data-fn="n">n</sup> */
const FootnoteRef = Node.create({
  name: "footnoteRef",
  group: "inline",
  inline: true,
  atom: true,
  selectable: true,
  addAttributes() {
    return {
      n: {
        default: 1,
        parseHTML: (el) => Number(el.getAttribute("data-fn")) || 1,
        renderHTML: (attrs) => ({ "data-fn": String(attrs.n) }),
      },
    };
  },
  parseHTML() {
    return [{ tag: "sup[data-fn]" }];
  },
  renderHTML({ node, HTMLAttributes }) {
    return ["sup", mergeAttributes(HTMLAttributes), String(node.attrs.n)];
  },
  renderText({ node }) {
    return `[${node.attrs.n}]`;
  },
  addCommands() {
    return {
      insertFootnoteRef:
        (n) =>
        ({ commands }) =>
          commands.insertContent({ type: this.name, attrs: { n } }),
    };
  },
});

/** İçerikteki belirli bir dipnot işaretini siler. */
export function removeFootnoteRefs(editor: Editor, n: number) {
  const positions: number[] = [];
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === "footnoteRef" && node.attrs.n === n) positions.push(pos);
  });
  if (!positions.length) return;
  const tr = editor.state.tr;
  for (const pos of positions.reverse()) tr.delete(pos, pos + 1);
  editor.view.dispatch(tr);
}

/** İçerikte geçen dipnot numaraları. */
export function footnoteNumbersInDoc(editor: Editor) {
  const nums = new Set<number>();
  editor.state.doc.descendants((node) => {
    if (node.type.name === "footnoteRef") nums.add(node.attrs.n as number);
  });
  return nums;
}

/* ═══════════════════════ Editör ═══════════════════════ */

function Btn({
  onClick,
  active,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={cn(
        "grid h-8 min-w-8 place-items-center px-1.5 text-[0.8rem] font-semibold transition-colors disabled:opacity-35",
        active ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

const Sep = () => <span className="mx-1 h-5 w-px self-center bg-rule" aria-hidden />;

export function RichTextEditor({
  content,
  onChange,
  editable = true,
  onEditor,
  onRequestImage,
  onRequestFootnote,
}: {
  content: string;
  onChange: (html: string) => void;
  editable?: boolean;
  onEditor?: (editor: Editor) => void;
  onRequestImage: () => void;
  onRequestFootnote: () => void;
}) {
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkValue, setLinkValue] = useState("");
  const linkInput = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    editable,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      TableKit.configure({ table: { resizable: false } }),
      Placeholder.configure({ placeholder: "Yazmaya başlayın… Ara başlıklar için araç çubuğunu ya da ## kısayolunu kullanın." }),
      CharacterCount,
      Callout,
      Figure,
      Cite,
      FootnoteRef,
    ],
    content,
    editorProps: {
      attributes: {
        class: "prose-kb kb-editor min-h-[28rem] px-1 py-6 outline-none",
        "aria-label": "Yazı içeriği",
        role: "textbox",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  useEffect(() => {
    if (editor) onEditor?.(editor);
  }, [editor, onEditor]);

  useEffect(() => {
    editor?.setEditable(editable);
  }, [editor, editable]);

  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      if (!e) return null;
      return {
        p: e.isActive("paragraph"),
        h2: e.isActive("heading", { level: 2 }),
        h3: e.isActive("heading", { level: 3 }),
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        underline: e.isActive("underline"),
        strike: e.isActive("strike"),
        code: e.isActive("code"),
        link: e.isActive("link"),
        cite: e.isActive("cite"),
        quote: e.isActive("blockquote"),
        ul: e.isActive("bulletList"),
        ol: e.isActive("orderedList"),
        callout: e.isActive("callout") ? (e.getAttributes("callout").type as string) : null,
        table: e.isActive("table"),
        canUndo: e.can().undo(),
        canRedo: e.can().redo(),
        words: e.storage.characterCount.words() as number,
      };
    },
  });

  if (!editor || !s) {
    return <div className="skeleton h-[32rem] w-full" aria-label="Editör yükleniyor" />;
  }

  const c = () => editor.chain().focus();
  const openLink = () => {
    setLinkValue((editor.getAttributes("link").href as string) ?? "");
    setLinkOpen(true);
    setTimeout(() => linkInput.current?.focus(), 0);
  };
  const applyLink = () => {
    const href = linkValue.trim();
    if (!href) c().extendMarkRange("link").unsetLink().run();
    else if (/^(https?:\/\/|mailto:|\/|#)/i.test(href)) c().extendMarkRange("link").setLink({ href }).run();
    else c().extendMarkRange("link").setLink({ href: `https://${href}` }).run();
    setLinkOpen(false);
  };

  return (
    <div className="border border-rule focus-within:border-ink">
      {editable && (
        <div className="sticky top-14 z-20 border-b border-rule bg-paper/95 backdrop-blur" role="toolbar" aria-label="Biçimlendirme">
          <div className="flex flex-wrap items-center gap-0.5 px-2 py-1.5">
            <Btn label="Paragraf" active={s.p} onClick={() => c().setParagraph().run()}>
              ¶
            </Btn>
            <Btn label="Ara başlık" active={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}>
              H2
            </Btn>
            <Btn label="Alt başlık" active={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}>
              H3
            </Btn>
            <Sep />
            <Btn label="Kalın (Ctrl+B)" active={s.bold} onClick={() => c().toggleBold().run()}>
              <b>K</b>
            </Btn>
            <Btn label="İtalik (Ctrl+I)" active={s.italic} onClick={() => c().toggleItalic().run()}>
              <i className="font-serif">İ</i>
            </Btn>
            <Btn label="Altı çizili (Ctrl+U)" active={s.underline} onClick={() => c().toggleUnderline().run()}>
              <u>A</u>
            </Btn>
            <Btn label="Üstü çizili" active={s.strike} onClick={() => c().toggleStrike().run()}>
              <s>Ü</s>
            </Btn>
            <Btn label="Kod" active={s.code} onClick={() => c().toggleCode().run()}>
              {"</>"}
            </Btn>
            <Btn label="Bağlantı" active={s.link} onClick={openLink}>
              <IconLink size={15} />
            </Btn>
            <Sep />
            <Btn label="Madde listesi" active={s.ul} onClick={() => c().toggleBulletList().run()}>
              <IconList size={15} />
            </Btn>
            <Btn label="Numaralı liste" active={s.ol} onClick={() => c().toggleOrderedList().run()}>
              1.
            </Btn>
            <Btn label="Alıntı" active={s.quote} onClick={() => c().toggleBlockquote().run()}>
              <IconQuote size={15} />
            </Btn>
            <Btn label="Alıntı kaynağı (cite)" active={s.cite} onClick={() => c().toggleCite().run()}>
              — K
            </Btn>
            <Sep />
            <label className="sr-only" htmlFor="kutu-turu">
              Bilgi kutusu
            </label>
            <select
              id="kutu-turu"
              value={s.callout ?? ""}
              onChange={(e) => {
                const v = e.target.value;
                if (v === "") c().unsetCallout().run();
                else c().setCallout(v).run();
              }}
              className="h-8 border border-rule bg-paper px-1.5 text-[0.78rem] font-semibold text-ink-2"
              title="Bilgi kutusu"
            >
              <option value="">Kutu yok</option>
              {CALLOUTS.map((k) => (
                <option key={k.type} value={k.type}>
                  {k.label}
                </option>
              ))}
            </select>
            <Btn label="Görsel / şekil ekle" onClick={onRequestImage}>
              <IconImage size={15} />
            </Btn>
            <Btn label="Dipnot ekle" onClick={onRequestFootnote}>
              ¹
            </Btn>
            <Btn label="Tablo ekle" active={s.table} onClick={() => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>
              <IconGrid size={15} />
            </Btn>
            <Btn label="Ayraç" onClick={() => c().setHorizontalRule().run()}>
              ✦
            </Btn>
            <Sep />
            <Btn label="Geri al (Ctrl+Z)" disabled={!s.canUndo} onClick={() => c().undo().run()}>
              ↶
            </Btn>
            <Btn label="Yinele (Ctrl+Shift+Z)" disabled={!s.canRedo} onClick={() => c().redo().run()}>
              ↷
            </Btn>
            <span className="ml-auto px-2 text-xs tabular-nums text-ink-3" aria-live="polite">
              {s.words.toLocaleString("tr-TR")} sözcük · ~{Math.max(1, Math.round(s.words / 200))} dk
            </span>
          </div>
          {s.table && (
            <div className="flex flex-wrap items-center gap-1 border-t border-rule px-2 py-1.5 text-xs">
              <span className="mr-1 font-semibold text-ink-3">Tablo:</span>
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => c().addRowAfter().run()}>
                + Satır
              </button>
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => c().addColumnAfter().run()}>
                + Sütun
              </button>
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => c().deleteRow().run()}>
                − Satır
              </button>
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => c().deleteColumn().run()}>
                − Sütun
              </button>
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => c().toggleHeaderRow().run()}>
                Başlık satırı
              </button>
              <button type="button" className="btn btn-quiet btn-sm text-danger" onClick={() => c().deleteTable().run()}>
                Tabloyu sil
              </button>
            </div>
          )}
          {linkOpen && (
            <div className="flex flex-wrap items-center gap-2 border-t border-rule px-3 py-2">
              <label htmlFor="baglanti-adresi" className="text-xs font-semibold text-ink-3">
                Bağlantı
              </label>
              <input
                id="baglanti-adresi"
                ref={linkInput}
                value={linkValue}
                onChange={(e) => setLinkValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyLink();
                  }
                  if (e.key === "Escape") setLinkOpen(false);
                }}
                placeholder="https://… ya da /bilim/yazi-adi"
                className="field-box min-w-[16rem] flex-1 py-1.5 text-sm"
              />
              <button type="button" className="btn btn-primary btn-sm" onClick={applyLink}>
                Uygula
              </button>
              {s.link && (
                <button
                  type="button"
                  className="btn btn-quiet btn-sm"
                  onClick={() => {
                    c().extendMarkRange("link").unsetLink().run();
                    setLinkOpen(false);
                  }}
                >
                  Kaldır
                </button>
              )}
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => setLinkOpen(false)}>
                Vazgeç
              </button>
            </div>
          )}
        </div>
      )}
      <div className="px-4 sm:px-8">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
