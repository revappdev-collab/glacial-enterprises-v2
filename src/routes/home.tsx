import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard, MapPin, Users } from "lucide-react";
import { MachineCard } from "@/components/MachineCard";
import { TopHeader } from "@/components/TopHeader";
import { cardStatusLabel, formatDateTime, formatMoney } from "@/lib/mock-data";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/home")({
  head: () => ({ meta: [{ title: "Home · Glacial Enterprises" }] }),
  component: HomeScreen,
});

function HomeScreen() {
  const { user, machines, promotions, ledger, claims } = useApp();
  if (!user) return null;

  const nearby = [...machines].sort((a, b) => a.distanceMi - b.distanceMi).slice(0, 3);
  const lastCredit = ledger[0];
  const lastClaim = claims[0];

  return (
    <div className="min-h-dvh bg-background pb-4">
      <TopHeader />
      <div className="px-4 pt-4">
        <section className="bg-primary p-4 text-white">
          <p className="text-xs uppercase tracking-[0.16em] text-white/70">Prepaid card balance</p>
          <p className="mt-1 font-display text-4xl">{formatMoney(user.cardBalance)}</p>
          <p className="mt-2 text-xs text-white/80">
            {cardStatusLabel(user.cardStatus)}
            {user.cardLast4 ? ` · ····${user.cardLast4}` : ""}
          </p>
          <p className="mt-3 text-sm text-white/90">
            Sign up bonuses, referral rewards, and special promo credits land on your Glacial prepaid card.
          </p>
        </section>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { to: "/map", label: "Find Nearby Machine", icon: MapPin },
            { to: "/wallet", label: "My Card", icon: CreditCard },
            { to: "/referral", label: "Referral", icon: Users },
          ].map((a) => (
            <Link
              key={a.to}
              to={a.to as "/"}
              className="flex flex-col items-center gap-2 border border-border bg-card px-1 py-3 text-center"
            >
              <a.icon size={20} strokeWidth={2} className="text-primary" />
              <span className="text-[10px] font-semibold leading-tight text-foreground">{a.label}</span>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex items-end justify-between">
          <h2 className="font-display text-lg">Active Promotions</h2>
          <Link to="/promotions" className="text-xs font-semibold text-primary">
            View all
          </Link>
        </div>
        <div className="no-scrollbar mt-2 flex gap-3 overflow-x-auto">
          {promotions.map((p) => (
            <Link key={p.id} to={p.href as "/"} className="w-[78%] shrink-0 border border-border bg-card">
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img src={p.imageUrl} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-3">
                <p className="font-display text-sm text-foreground">{p.title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">Ends {p.expiry}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex items-end justify-between">
          <h2 className="font-display text-lg">Nearby Machines</h2>
          <Link to="/map" className="text-xs font-semibold text-primary">
            View All
          </Link>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Get directions, then use your prepaid card at the machine.
        </p>
        <div className="mt-2 space-y-3">
          {nearby.map((m) => (
            <MachineCard key={m.id} machine={m} compact />
          ))}
        </div>

        <div className="mt-6 flex items-end justify-between">
          <h2 className="font-display text-lg">Recent Activity</h2>
          <Link to="/wallet" className="text-xs font-semibold text-primary">
            View Card
          </Link>
        </div>
        <div className="mt-2 border border-border bg-card">
          {lastCredit && (
            <div className="border-b border-border px-4 py-3">
              <p className="text-sm font-semibold">Latest credit</p>
              <p className="text-xs text-muted-foreground">
                {lastCredit.note} · {lastCredit.amount >= 0 ? "+" : ""}
                {formatMoney(lastCredit.amount)} · {formatDateTime(lastCredit.datetime)}
              </p>
            </div>
          )}
          {lastClaim ? (
            <div className="px-4 py-3">
              <p className="text-sm font-semibold">Last offer claimed</p>
              <p className="text-xs text-muted-foreground">
                {lastClaim.code} · +{formatMoney(lastClaim.creditAdded)}
              </p>
            </div>
          ) : (
            <div className="px-4 py-3 text-sm text-muted-foreground">No promo offers claimed yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
