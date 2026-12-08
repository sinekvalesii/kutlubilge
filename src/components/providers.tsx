"use client";

import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { isSupabaseConfigured } from "@/lib/env";
import { getBrowserClient } from "@/lib/supabase/client";
import type { UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

/* ─────────────────────────── Oturum bağlamı ─────────────────────────── */

export interface MiniProfile {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
  role: UserRole;
  is_banned: boolean;
}

type AuthState =
  | { status: "disabled" }
  | { status: "loading" }
  | { status: "anon" }
  | { status: "auth"; userId: string; email: string | null; profile: MiniProfile | null };

interface AuthContextValue {
  state: AuthState;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({ state: { status: "disabled" }, refresh: async () => {} });

function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(isSupabaseConfigured ? { status: "loading" } : { status: "disabled" });

  const load = useCallback(async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      setState({ status: "anon" });
      return;
    }
    const { data } = await supabase
      .from("profiles")
      .select("id, username, full_name, avatar_url, role, is_banned")
      .eq("id", session.user.id)
      .maybeSingle();
    setState({ status: "auth", userId: session.user.id, email: session.user.email ?? null, profile: (data as MiniProfile) ?? null });
  }, []);

  useEffect(() => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    // İlk durum ve sonraki oturum değişiklikleri; dış sistemle eşitleme.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "INITIAL_SESSION") return;
      // Supabase istemcisinin kilitlenmemesi için çağrıyı olay döngüsünün sonraki turuna bırak.
      setTimeout(() => void load(), 0);
    });
    return () => data.subscription.unsubscribe();
  }, [load]);

  const value = useMemo(() => ({ state, refresh: load }), [state, load]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

/* ─────────────────────────── Bildirim baloncukları ─────────────────────────── */

type ToastTone = "default" | "success" | "error";
interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
  href?: string;
}

const ToastContext = createContext<(message: string, tone?: ToastTone, href?: string) => void>(() => {});

function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);

  const push = useCallback((message: string, tone: ToastTone = "default", href?: string) => {
    counter.current += 1;
    const id = counter.current;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone, href }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4200);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[70] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:pr-6"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <m.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.18 } }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={cn(
                "pointer-events-auto flex max-w-sm items-start gap-3 border bg-ink px-4 py-3 text-sm text-paper shadow-[0_8px_30px_-12px_rgb(0_0_0/0.45)]",
                t.tone === "error" && "border-danger",
                t.tone === "success" && "border-bronze-bright",
                t.tone === "default" && "border-ink",
              )}
              role={t.tone === "error" ? "alert" : "status"}
            >
              <span
                aria-hidden
                className={cn(
                  "mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45",
                  t.tone === "error" ? "bg-danger" : "bg-bronze-bright",
                )}
              />
              {t.href ? (
                <a href={t.href} className="underline-offset-2 hover:underline">
                  {t.message}
                </a>
              ) : (
                <span>{t.message}</span>
              )}
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

/* ─────────────────────────── Kök sağlayıcı ─────────────────────────── */

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <ToastProvider>
          <AuthProvider>{children}</AuthProvider>
        </ToastProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
