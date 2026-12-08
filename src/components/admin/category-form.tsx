"use client";

import { useActionState, useState } from "react";
import { saveCategory, saveTag } from "@/app/actions/admin";
import { useActionFeedback } from "@/components/admin/action-form";
import { Field, SubmitButton } from "@/components/form";
import type { ActionState, Category } from "@/lib/types";
import { slugify } from "@/lib/utils";

export function CategoryForm({ category, onDone }: { category?: Category; onDone?: () => void }) {
  const [state, action] = useActionState<ActionState, FormData>(saveCategory, {});
  const [name, setName] = useState(category?.name ?? "");
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [touched, setTouched] = useState(Boolean(category));
  useActionFeedback(state, { onOk: onDone });
  const fe = state.fieldErrors ?? {};
  const uid = category?.id ?? "yeni";

  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2" noValidate>
      <input type="hidden" name="id" value={category?.id ?? ""} />
      <Field label="Ad" name={`name-${uid}`} error={fe.name}>
        <input
          id={`name-${uid}`}
          name="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (!touched) setSlug(slugify(e.target.value, 60));
          }}
          required
          maxLength={60}
          className="field-input"
        />
      </Field>
      <Field label="Kısa ad (URL)" name={`slug-${uid}`} error={fe.slug} hint={`/${slug || "kisa-ad"}`}>
        <input
          id={`slug-${uid}`}
          name="slug"
          value={slug}
          onChange={(e) => {
            setTouched(true);
            setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
          }}
          required
          maxLength={60}
          className="field-input font-mono text-sm"
        />
      </Field>
      <Field label="Romen rakamı / simge" name={`numeral-${uid}`} error={fe.numeral} hint="Örn. XIII">
        <input id={`numeral-${uid}`} name="numeral" defaultValue={category?.numeral ?? ""} maxLength={8} className="field-input" />
      </Field>
      <Field label="Sıra" name={`sort-${uid}`} error={fe.sort_order} hint="Küçük sayı önce gelir">
        <input id={`sort-${uid}`} name="sort_order" type="number" min={0} max={10000} defaultValue={category?.sort_order ?? 200} className="field-input" />
      </Field>
      <Field label="Kısa açıklama" name={`desc-${uid}`} error={fe.description} className="sm:col-span-2">
        <input id={`desc-${uid}`} name="description" defaultValue={category?.description ?? ""} maxLength={300} className="field-input" />
      </Field>
      <Field label="Tanıtım metni" name={`long-${uid}`} error={fe.long_description} className="sm:col-span-2">
        <textarea id={`long-${uid}`} name="long_description" defaultValue={category?.long_description ?? ""} rows={3} maxLength={1200} className="field-box resize-y" />
      </Field>
      <Field label="Alt başlıklar" name={`sub-${uid}`} error={fe.subtopics} hint="Virgülle ayırın (en fazla 12)" className="sm:col-span-2">
        <input id={`sub-${uid}`} name="subtopics" defaultValue={category?.subtopics.join(", ") ?? ""} className="field-input" />
      </Field>
      <Field label="Kapak görseli" name={`cover-${uid}`} error={fe.cover_image} hint="/art/… yolu ya da yüklenmiş görsel adresi">
        <input id={`cover-${uid}`} name="cover_image" defaultValue={category?.cover_image ?? ""} className="field-input" />
      </Field>
      <label className="flex items-center gap-2.5 self-end pb-2 text-sm">
        <input type="checkbox" name="show_in_nav" defaultChecked={category?.show_in_nav ?? false} className="h-4 w-4 accent-[var(--bronze)]" />
        Üst menüde göster
      </label>
      <div className="sm:col-span-2">
        <SubmitButton className="btn btn-primary btn-sm" pendingLabel="Kaydediliyor…">
          {category ? "Değişiklikleri kaydet" : "Kategori oluştur"}
        </SubmitButton>
      </div>
    </form>
  );
}

export function TagForm({ tag }: { tag?: { id: string; name: string; slug: string } }) {
  const [state, action] = useActionState<ActionState, FormData>(saveTag, {});
  const [formKey, setFormKey] = useState(0);
  useActionFeedback(state, { onOk: () => !tag && setFormKey((k) => k + 1) });
  const fe = state.fieldErrors ?? {};
  return (
    <form key={formKey} action={action} className="flex flex-wrap items-start gap-2" noValidate>
      <input type="hidden" name="id" value={tag?.id ?? ""} />
      <div>
        <label className="sr-only" htmlFor={`tag-${tag?.id ?? "yeni"}`}>
          Etiket adı
        </label>
        <input
          id={`tag-${tag?.id ?? "yeni"}`}
          name="name"
          defaultValue={tag?.name ?? ""}
          placeholder="Etiket adı"
          maxLength={60}
          required
          className="field-box w-56 py-1.5 text-sm"
        />
        {fe.name && <p className="field-error">{fe.name}</p>}
      </div>
      <SubmitButton className="btn btn-ghost btn-sm" pendingLabel="…">
        {tag ? "Kaydet" : "Ekle"}
      </SubmitButton>
    </form>
  );
}
