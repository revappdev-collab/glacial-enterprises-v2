import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { BrandLogo, MachineMark, Mascot } from "@/components/BrandLogo";
import { images } from "@/img/photos";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glacial Enterprises" },
      { name: "description", content: "Chilled To Perfection — prepaid card, promo credits, and exclusive offers." },
    ],
  }),
  component: SplashScreen,
});

function SplashScreen() {
  const navigate = useNavigate();
  const { user, ready } = useApp();

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => {
      if (user) {
        void navigate({ to: "/home" });
      } else {
        void navigate({ to: "/onboarding" });
      }
    }, 5200);
    return () => window.clearTimeout(t);
  }, [navigate, user, ready]);

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <img
        src={images.photoOutdoor}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="splash-overlay absolute inset-0" />

      <span className="animate-frost pointer-events-none absolute left-1/2 top-[18%] h-56 w-56 -translate-x-1/2 rounded-full border-2 border-ice/80" />
      <span
        className="animate-frost pointer-events-none absolute left-1/2 top-[12%] h-72 w-72 -translate-x-1/2 rounded-full border border-ice/50"
        style={{ animationDelay: "0.7s" }}
      />

      <div className="animate-splash-in relative z-20 flex justify-center px-4 pt-[max(1.6rem,env(safe-area-inset-top))]">
        <BrandLogo variant="white" className="w-full max-w-[22.5rem]" imgClassName="max-h-[7.25rem]" />
      </div>

      <div className="animate-splash-in relative z-20 mx-auto mt-2 w-[58%] max-w-[15rem]">
        <MachineMark imgClassName="max-h-[34vh] drop-shadow-[0_14px_24px_rgba(0,0,40,0.4)]" />
      </div>

      <Mascot
        enter
        className="absolute -bottom-3 -right-8 z-20 w-[72%] max-w-[20rem] origin-bottom-right"
        imgClassName="max-h-[46vh] drop-shadow-[0_16px_28px_rgba(0,0,40,0.45)]"
      />

      <div className="absolute inset-x-0 bottom-0 z-30 h-1.5 bg-white/20">
        <div className="animate-splash-bar h-full bg-ice" />
      </div>
    </div>
  );
}
