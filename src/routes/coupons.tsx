import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/kit";
import { PrimaryButton } from "@/components/PrimaryButton";
import { couponLabel } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/coupons")({
  head: () => ({ meta: [{ title: "Coupons · Glacial Enterprises" }] }),
  component: CouponsScreen,
});

function CouponsScreen() {
  const { coupons, usedCouponCodes, pushToast, markCouponUsed } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-background pb-6">
      <Header
        title="Exclusive discounts"
        subtitle="Show or use these codes with your prepaid card at Glacial machines"
        fallbackTo="/wallet"
      />
      <div className="space-y-3 px-4 pt-2">
        {coupons.map((c) => {
          const used = usedCouponCodes.includes(c.code.toUpperCase());
          return (
            <article key={c.id} className={cn("border border-border bg-card p-4", used && "opacity-60")}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg">{c.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                  <p className="mt-2 font-display text-xl tracking-[0.12em] text-primary">{c.code}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {couponLabel(c)} · Expires {c.expires}
                  </p>
                </div>
                <span className="bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                  {used ? "Used" : couponLabel(c)}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <PrimaryButton
                  type="button"
                  variant="outline"
                  disabled={used}
                  onClick={async () => {
                    await navigator.clipboard.writeText(c.code);
                    pushToast("Coupon copied", c.code);
                  }}
                >
                  Copy code
                </PrimaryButton>
                <PrimaryButton
                  type="button"
                  disabled={used}
                  onClick={() => {
                    markCouponUsed(c.code);
                    pushToast("Ready to use", "Show this code with your prepaid card at the machine");
                    void navigate({ to: "/map" });
                  }}
                >
                  Find machine
                </PrimaryButton>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
