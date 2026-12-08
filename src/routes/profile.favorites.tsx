import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/kit";
import { MachineCard } from "@/components/MachineCard";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/profile/favorites")({
  head: () => ({ meta: [{ title: "Favorites · Glacial Enterprises" }] }),
  component: FavoritesScreen,
});

function FavoritesScreen() {
  const { machines, favorites, toggleFavorite } = useApp();
  const saved = machines.filter((m) => favorites.includes(m.id));

  return (
    <div className="min-h-dvh bg-background pb-6">
      <Header title="Favorite Locations" fallbackTo="/profile" />
      <div className="space-y-3 px-4">
        {saved.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Save machines from the detail screen to see them here.
          </p>
        )}
        {saved.map((m) => (
          <MachineCard key={m.id} machine={m} favorite onToggleFavorite={() => toggleFavorite(m.id)} />
        ))}
      </div>
    </div>
  );
}
