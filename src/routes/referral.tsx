import { createFileRoute } from "@tanstack/react-router";
import { Copy, Share2 } from "lucide-react";
import { Header } from "@/components/kit";
import { PrimaryButton } from "@/components/PrimaryButton";
import { formatMoney } from "@/lib/mock-data";
import { PROMO } from "@/lib/theme";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/referral")({
  head: () => ({ meta: [{ title: "Referral · Glacial Enterprises" }] }),
  component: ReferralScreen,
});

function ReferralScreen() {
  const { user, referrals, pushToast } = useApp();
  if (!user) return null;

  const bonus = referrals.filter((r) => r.status === "completed").reduce((sum, r) => sum + r.credit, 0);

  const copy = async () => {
    await navigator.clipboard.writeText(user.referralCode);
    pushToast("Code copied", user.referralCode);
  };

  const share = async () => {
    const text = `Join Glacial Enterprises with my code ${user.referralCode} — we both get ${formatMoney(PROMO.referralCredit)} promo credit on our prepaid cards when you sign up.`;
    if (navigator.share) {
      await navigator.share({ title: "Glacial Enterprises Referral", text });
      return;
    }
    await copy();
  };

  return (
    <div className="min-h-dvh bg-background pb-6">
      <Header title="Referral Program" fallbackTo="/home" />
      <div className="px-4">
        <div className="bg-primary p-5 text-white">
          <p className="text-xs uppercase tracking-[0.16em] text-white/70">Your referral code</p>
          <p className="mt-2 font-display text-3xl tracking-wide">{user.referralCode}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <PrimaryButton variant="ice" onClick={() => void copy()}>
              <Copy size={16} /> Copy
            </PrimaryButton>
            <PrimaryButton variant="outline" className="border-white text-white hover:bg-white/10" onClick={() => void share()}>
              <Share2 size={16} /> Share
            </PrimaryButton>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Invite friends to sign up. When they create an account with your code, you both receive{" "}
          {formatMoney(PROMO.referralCredit)} promotional credit on your prepaid cards.
        </p>
        <div className="mt-4 border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Total referral credit</p>
          <p className="font-display text-2xl text-primary">{formatMoney(bonus)}</p>
        </div>
        <h2 className="mt-6 font-display text-lg">Referral status</h2>
        <div className="mt-2 border border-border bg-card">
          {referrals.map((r, i) => (
            <div
              key={r.id}
              className={`flex items-center justify-between px-4 py-3 ${i < referrals.length - 1 ? "border-b border-border" : ""}`}
            >
              <div>
                <p className="text-sm font-semibold">{r.name}</p>
                <p className="text-xs capitalize text-muted-foreground">{r.status}</p>
              </div>
              <p className="text-sm font-semibold text-primary">{r.credit ? `+${formatMoney(r.credit)}` : "—"}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
