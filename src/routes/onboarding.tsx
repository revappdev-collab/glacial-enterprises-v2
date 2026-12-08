import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PrimaryButton, PrimaryLink } from "@/components/PrimaryButton";
import { ONBOARDING } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Welcome · Glacial Enterprises" }] }),
  component: OnboardingScreen,
});

function OnboardingScreen() {
  const [i, setI] = useState(0);
  const slide = ONBOARDING[i];
  const last = i === ONBOARDING.length - 1;
  const navigate = useNavigate();
  const { markOnboarded } = useApp();
  const startX = useRef(0);

  const skip = () => {
    markOnboarded();
    void navigate({ to: "/login" });
  };

  const next = () => {
    if (last) {
      markOnboarded();
      void navigate({ to: "/register" });
      return;
    }
    setI((n) => n + 1);
  };

  const prev = () => {
    if (i > 0) setI((n) => n - 1);
  };

  return (
    <div
      className="relative min-h-dvh overflow-hidden bg-primary"
      onTouchStart={(e) => {
        startX.current = e.changedTouches[0]?.clientX ?? 0;
      }}
      onTouchEnd={(e) => {
        const end = e.changedTouches[0]?.clientX ?? startX.current;
        const dx = end - startX.current;
        if (dx < -48) next();
        if (dx > 48) prev();
      }}
    >
      {ONBOARDING.map((s, idx) => (
        <img
          key={s.title}
          src={s.image}
          alt={s.alt}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300",
            idx === i ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="onboard-scrim absolute inset-0" />

      <button
        type="button"
        onClick={skip}
        className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-20 bg-black/25 px-3 py-1.5 text-sm font-semibold text-white"
      >
        Skip
      </button>

      <div className="relative z-10 flex min-h-dvh flex-col justify-end px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(4.5rem,env(safe-area-inset-top))]">
        <div className="animate-fade-up">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ice">
            {i + 1} / {ONBOARDING.length}
          </p>
          <h1 className="mt-2 font-display text-[1.85rem] leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,40,0.55)]">
            {slide.title}
          </h1>
          <p className="mt-3 max-w-[22rem] text-[15px] leading-relaxed text-white">
            {slide.body}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2">
          {ONBOARDING.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={cn("h-1.5 rounded-none transition-all", idx === i ? "w-8 bg-ice" : "w-3 bg-white/40")}
            />
          ))}
        </div>

        <div className="mt-6">
          {last ? (
            <>
              <PrimaryButton full onClick={next}>
                Get Started
              </PrimaryButton>
              <PrimaryLink to="/login" variant="ghost" full className="mt-2 text-white hover:bg-white/10" onClick={skip}>
                I already have an account
              </PrimaryLink>
            </>
          ) : (
            <PrimaryButton full onClick={next}>
              Continue
            </PrimaryButton>
          )}
        </div>
      </div>
    </div>
  );
}
