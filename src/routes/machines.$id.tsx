import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard, Heart, Navigation } from "lucide-react";
import { Header } from "@/components/kit";
import { StatusDot } from "@/components/MachineCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { CATEGORY_LABEL, cardStatusLabel, formatMoney } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { BRAND } from "@/lib/theme";

export const Route = createFileRoute("/machines/$id")({
  head: () => ({ meta: [{ title: "Machine · Glacial Enterprises" }] }),
  component: MachineDetailScreen,
});

function MachineDetailScreen() {
  const { id } = Route.useParams();
  const { machines, favorites, toggleFavorite, pushToast, user } = useApp();
  const machine = machines.find((m) => m.id === id);

  if (!machine) {
    return (
      <div className="p-6">
        <Header title="Machine" fallbackTo="/map" />
        <p className="text-sm text-muted-foreground">This machine could not be found.</p>
      </div>
    );
  }

  const fav = favorites.includes(machine.id);
  const available = machine.status !== "maintenance";

  return (
    <div className="min-h-dvh bg-background pb-6">
      <Header title="Machine Detail" fallbackTo="/map" />
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img src={machine.imageUrl} alt={machine.name} className="h-full w-full object-cover" />
      </div>
      <div className="px-4 pt-4">
        <span className="bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
          {CATEGORY_LABEL[machine.category]}
        </span>
        <h1 className="mt-3 font-display text-2xl">{machine.name}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {machine.address}, {machine.city}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <StatusDot status={machine.status} />
          <p className="text-xs font-semibold text-foreground">{machine.hours}</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link to="/directions/$id" params={{ id: machine.id }}>
            <PrimaryButton full type="button">
              <Navigation size={16} strokeWidth={2} />
              Get Directions
            </PrimaryButton>
          </Link>
          <PrimaryButton type="button" variant={fav ? "ice" : "outline"} full onClick={() => toggleFavorite(machine.id)}>
            <Heart size={16} strokeWidth={2} className={fav ? "fill-current" : ""} />
            {fav ? "Saved" : "Add to Favorites"}
          </PrimaryButton>
        </div>

        <div className="mt-6 border border-border bg-card p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">At this machine</p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">Ice</p>
              <p className="font-display text-lg">{machine.icePriceLabel}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Water</p>
              <p className="font-display text-lg">{machine.waterPriceLabel}</p>
            </div>
          </div>
          {!available && (
            <p className="mt-3 text-sm text-muted-foreground">
              This machine is in maintenance. Choose another nearby location.
            </p>
          )}
        </div>

        <div className="mt-4 border border-border bg-primary p-4 text-white">
          <div className="flex items-start gap-3">
            <CreditCard size={22} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-display text-lg">Pay with your prepaid card</p>
              <p className="mt-1 text-sm text-white/85">
                Use your Glacial prepaid card here for ice and water. Promo credits and exclusive discounts apply on
                your registered card.
              </p>
              {user && (
                <p className="mt-2 text-xs text-ice">
                  {cardStatusLabel(user.cardStatus)} · Balance {formatMoney(user.cardBalance)}
                  {user.cardLast4 ? ` · ····${user.cardLast4}` : ""}
                </p>
              )}
              <Link to="/wallet" className="mt-3 inline-block text-sm font-semibold text-ice">
                View prepaid card
              </Link>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="mt-4 text-sm font-semibold text-primary"
          onClick={() =>
            pushToast("Issue reported", `Support will follow up. ${BRAND.phone} · ${BRAND.email}`)
          }
        >
          Report an Issue
        </button>
        <p className="mt-2 text-xs text-muted-foreground">
          <Link to="/profile/favorites" className="font-semibold text-primary">
            View favorite locations
          </Link>
        </p>
      </div>
    </div>
  );
}
