import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/kit";
import { BRAND } from "@/lib/theme";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Help · Glacial Enterprises" }] }),
  component: HelpScreen,
});

function HelpScreen() {
  return (
    <div className="min-h-dvh bg-background">
      <Header title="Help / Support" fallbackTo="/profile" />
      <div className="space-y-3 px-4">
        <div className="border border-border bg-card p-4">
          <p className="font-display text-lg">{BRAND.company}</p>
          <p className="mt-1 text-sm text-muted-foreground">{BRAND.tagline}</p>
          <p className="mt-3 text-sm">{BRAND.address}</p>
          <a href={`tel:${BRAND.phone}`} className="mt-2 block text-sm font-semibold text-primary">
            {BRAND.phone}
          </a>
          <a href={`mailto:${BRAND.email}`} className="mt-1 block text-sm font-semibold text-primary">
            {BRAND.email}
          </a>
          <a href={BRAND.website} target="_blank" rel="noreferrer" className="mt-1 block text-sm font-semibold text-primary">
            glacialenterprises.com
          </a>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Family owned and operated, serving Southern California. Questions about your prepaid card, promo
          credits, or exclusive offers? Contact us. For machine issues, use Report an Issue on a machine detail
          screen or call us directly.
        </p>
      </div>
    </div>
  );
}
