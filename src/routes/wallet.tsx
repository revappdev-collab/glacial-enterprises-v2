import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/TopHeader";
import { PrimaryButton } from "@/components/PrimaryButton";
import { PROMO } from "@/lib/theme";
import { cardStatusLabel, couponLabel, formatDateTime, formatMoney } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/wallet")({
  head: () => ({ meta: [{ title: "Prepaid Card · Glacial Enterprises" }] }),
  component: WalletScreen,
});

function WalletScreen() {
  const { user, offers, coupons, usedCouponCodes, ledger, claims, claimOffer, activateCard } = useApp();
  const [openHow, setOpenHow] = useState(false);
  if (!user) return null;

  const claimedIds = new Set(claims.map((c) => c.offerId));

  return (
    <div className="min-h-dvh bg-background pb-6">
      <PageHeader title="Prepaid Card" subtitle="Credits, offers & exclusive discounts" />
      <div className="px-4 pt-5">
        <div className="border border-border bg-primary p-4 text-white">
          <p className="text-xs uppercase tracking-[0.16em] text-white/70">Card balance</p>
          <p className="mt-1 font-display text-4xl">{formatMoney(user.cardBalance)}</p>
          <p className="mt-2 text-sm text-white/85">
            {cardStatusLabel(user.cardStatus)}
            {user.cardLast4 ? ` · ····${user.cardLast4}` : ""}
          </p>
          {user.cardStatus !== "active" && (
            <PrimaryButton variant="ice" className="mt-4 min-h-10 px-3 text-xs" onClick={activateCard}>
              {user.cardStatus === "pending" ? "Mark card as shipped / activate" : "Activate card"}
            </PrimaryButton>
          )}
        </div>

        <div className="mt-6 flex items-end justify-between">
          <h2 className="font-display text-lg">Exclusive discounts</h2>
          <Link to="/coupons" className="text-xs font-semibold text-primary">
            View all
          </Link>
        </div>
        <div className="mt-3 space-y-2">
          {coupons.slice(0, 3).map((c) => {
            const used = usedCouponCodes.includes(c.code.toUpperCase());
            return (
              <Link
                key={c.id}
                to="/coupons"
                className={cn("flex items-center justify-between border border-border bg-card px-3 py-3", used && "opacity-60")}
              >
                <div>
                  <p className="font-display text-sm">{c.title}</p>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">{c.code}</p>
                </div>
                <span className="text-[11px] font-semibold text-muted-foreground">{used ? "Used" : couponLabel(c)}</span>
              </Link>
            );
          })}
        </div>

        <h2 className="mt-6 font-display text-lg">Promo offers</h2>
        <p className="mt-1 text-xs text-muted-foreground">Claim exclusive credits loaded onto your prepaid card.</p>
        <div className="mt-3 space-y-3">
          {offers.map((o) => {
            const claimed = claimedIds.has(o.id);
            return (
              <article key={o.id} className="flex gap-3 border border-border bg-card p-3">
                <div className="h-20 w-20 shrink-0 overflow-hidden bg-muted">
                  <img src={o.imageUrl} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base">{o.name}</h3>
                  <p className="text-xs font-semibold text-primary">{o.description}</p>
                  <PrimaryButton
                    className={cn("mt-2 min-h-10 px-3 text-xs", claimed && "bg-[#B8BEC8] hover:bg-[#B8BEC8]")}
                    disabled={claimed}
                    onClick={() => claimOffer(o.id)}
                  >
                    {claimed ? "Already claimed" : `Claim ${formatMoney(o.creditAmount)}`}
                  </PrimaryButton>
                </div>
              </article>
            );
          })}
        </div>

        <h2 className="mt-6 font-display text-lg">Credit activity</h2>
        <div className="mt-3 border border-border bg-card">
          {ledger.slice(0, 6).map((entry, i) => (
            <div
              key={entry.id}
              className={`flex items-start justify-between gap-3 px-3 py-3 ${i < Math.min(ledger.length, 6) - 1 ? "border-b border-border" : ""}`}
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold">{entry.note}</p>
                <p className="text-[11px] capitalize text-muted-foreground">
                  {entry.type} · {formatDateTime(entry.datetime)}
                </p>
              </div>
              <p className={cn("shrink-0 text-sm font-semibold", entry.amount >= 0 ? "text-primary" : "text-foreground")}>
                {entry.amount >= 0 ? "+" : ""}
                {formatMoney(entry.amount)}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpenHow((s) => !s)}
          className="mt-6 w-full border border-border bg-card px-4 py-3 text-left"
        >
          <p className="font-display text-base">How prepaid rewards work</p>
          {openHow && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Sign up to receive a physical prepaid card delivered to you. Glacial can load signup bonuses (
              {formatMoney(PROMO.signupCredit)}), referral rewards ({formatMoney(PROMO.referralCredit)}), and special
              promo credits onto your card. Use the card at Glacial machines, claim exclusive discounts in the app, and
              get push alerts for limited-time offers. Credits are allocated by Glacial — not earned from automatic
              purchase tracking.
            </p>
          )}
        </button>
      </div>
    </div>
  );
}
