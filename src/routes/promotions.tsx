import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/kit";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/promotions")({
  head: () => ({ meta: [{ title: "Promotions · Glacial Enterprises" }] }),
  component: PromotionsScreen,
});

function PromotionsScreen() {
  const { promotions } = useApp();

  return (
    <div className="min-h-dvh bg-background pb-6">
      <Header title="Promotions / Offers" fallbackTo="/home" />
      <div className="space-y-4 px-4">
        {promotions.map((p) => (
          <article key={p.id} className="border border-border bg-card">
            <div className="aspect-[16/8] overflow-hidden bg-muted">
              <img src={p.imageUrl} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <h2 className="font-display text-lg">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <p className="mt-2 text-xs font-semibold text-primary">Expires {p.expiry}</p>
              <Link to={p.href as "/"} className="mt-3 inline-block text-sm font-semibold text-primary">
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
