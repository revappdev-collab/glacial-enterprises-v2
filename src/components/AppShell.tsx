import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { BottomNav } from "@/components/BottomNav";
import { useApp } from "@/lib/store";

const PUBLIC = new Set(["/", "/onboarding", "/login", "/register", "/forgot-password", "/terms"]);

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, ready, toasts, dismissToast } = useApp();
  const navigate = useNavigate();
  const isPublic = PUBLIC.has(pathname);
  const showNav = !isPublic && !!user;

  useEffect(() => {
    if (!ready || isPublic || user) return;
    void navigate({ to: "/login" });
  }, [isPublic, user, navigate, ready]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-background shadow-[0_0_0_1px_var(--border-light)]">
      <main className="flex-1">{children}</main>
      {showNav && <BottomNav />}
      {toasts.length > 0 && (
        <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
          <div className="flex w-full max-w-[480px] flex-col gap-2">
            {toasts.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => dismissToast(t.id)}
                className="pointer-events-auto border border-primary bg-primary px-4 py-3 text-left text-sm text-white"
              >
                <span className="block font-semibold">{t.title}</span>
                {t.body && <span className="mt-0.5 block text-xs text-white/80">{t.body}</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
