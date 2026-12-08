import { Link } from "@tanstack/react-router";
import { Heart, Navigation } from "lucide-react";
import { CATEGORY_LABEL, statusLabel, type Machine } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { PrimaryButton } from "./PrimaryButton";

export function StatusDot({ status }: { status: Machine["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide",
        status === "online" && "text-success",
        status === "low_stock" && "text-warning",
        status === "maintenance" && "text-danger",
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-none",
          status === "online" && "bg-success",
          status === "low_stock" && "bg-warning",
          status === "maintenance" && "bg-danger",
        )}
      />
      {statusLabel(status)}
    </span>
  );
}

export function MachineCard({
  machine,
  favorite,
  onToggleFavorite,
  compact,
}: {
  machine: Machine;
  favorite?: boolean;
  onToggleFavorite?: () => void;
  compact?: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-none border border-border bg-card">
      <div className={cn("relative overflow-hidden bg-muted", compact ? "aspect-[16/8]" : "aspect-[16/9]")}>
        <img src={machine.imageUrl} alt={machine.name} className="h-full w-full object-cover" />
        <span className="absolute left-2 top-2 bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
          {CATEGORY_LABEL[machine.category]}
        </span>
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-display text-base text-foreground">{machine.name}</h3>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {machine.address}, {machine.city}
            </p>
          </div>
          <span className="shrink-0 text-xs font-semibold text-primary">{machine.distanceMi.toFixed(1)} mi</span>
        </div>
        <div className="mt-2">
          <StatusDot status={machine.status} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link to="/directions/$id" params={{ id: machine.id }} className="block">
            <PrimaryButton type="button" variant="outline" full className="min-h-10 text-xs">
              <Navigation size={14} strokeWidth={2} />
              Directions
            </PrimaryButton>
          </Link>
          <PrimaryLink to="/machines/$id" params={{ id: machine.id }} full className="min-h-10 text-xs">
            Details
          </PrimaryLink>
        </div>
        {onToggleFavorite && (
          <button
            type="button"
            onClick={onToggleFavorite}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
          >
            <Heart
              size={14}
              strokeWidth={2}
              className={favorite ? "fill-ice text-ice" : "text-primary"}
            />
            {favorite ? "Saved" : "Save"}
          </button>
        )}
      </div>
    </article>
  );
}

function PrimaryLink({
  to,
  params,
  children,
  full,
  className,
}: {
  to: string;
  params?: Record<string, string>;
  children: React.ReactNode;
  full?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={to as "/"}
      params={params}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-none bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary-dark",
        full && "w-full",
        className,
      )}
    >
      {children}
    </Link>
  );
}
