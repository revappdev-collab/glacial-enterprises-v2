import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { InAppMapLazy } from "@/components/InAppMapLazy";
import { MachineCard } from "@/components/MachineCard";
import { PageHeader } from "@/components/TopHeader";
import { DEFAULT_USER, watchUserLocation, type LatLng } from "@/lib/geo";
import { CATEGORY_FILTERS, type MachineCategory } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "Find Machines · Glacial Enterprises" }] }),
  component: MapScreen,
});

function MapScreen() {
  const { machines, favorites, toggleFavorite } = useApp();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | MachineCategory>("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [origin, setOrigin] = useState<LatLng>(DEFAULT_USER);

  useEffect(() => watchUserLocation((point) => setOrigin(point)), []);

  const list = useMemo(() => {
    return machines
      .filter((m) => (filter === "all" ? true : m.category === filter))
      .filter((m) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return `${m.name} ${m.address} ${m.city}`.toLowerCase().includes(q);
      })
      .sort((a, b) => a.distanceMi - b.distanceMi);
  }, [machines, filter, query]);

  const selectedMachine = list.find((m) => m.id === selected);

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <PageHeader title="Find Nearby Machines" subtitle="Your location to each machine" />
      <div className="relative h-[42vh] min-h-[240px] overflow-hidden bg-[#d8eef5]">
        <div className="absolute left-3 right-3 top-3 z-[400]">
          <div className="flex items-center gap-2 border border-border bg-white px-3 py-2">
            <Search size={16} className="text-primary" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search location or address"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>
        <InAppMapLazy
          origin={origin}
          machines={list}
          routeTo={selectedMachine}
          className="h-full min-h-[240px] w-full"
        />
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3">
        {CATEGORY_FILTERS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFilter(c.id)}
            className={cn(
              "shrink-0 px-3 py-2 text-xs font-semibold",
              filter === c.id ? "bg-primary text-white" : "border border-border bg-card text-foreground",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 pb-4">
        {list.map((m) => (
          <div
            key={m.id}
            className={cn(selected === m.id && "ring-2 ring-primary")}
            onClick={() => setSelected(m.id)}
          >
            <MachineCard
              machine={m}
              favorite={favorites.includes(m.id)}
              onToggleFavorite={() => toggleFavorite(m.id)}
            />
          </div>
        ))}
        {list.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No machines match that search.</p>}
      </div>
    </div>
  );
}
