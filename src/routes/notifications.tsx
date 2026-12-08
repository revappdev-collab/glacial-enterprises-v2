import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/TopHeader";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications · Glacial Enterprises" }] }),
  component: NotificationsScreen,
});

function NotificationsScreen() {
  const { notifications, markNotificationRead, markAllRead } = useApp();
  const today = notifications.filter((n) => n.group === "today");
  const earlier = notifications.filter((n) => n.group === "earlier");

  return (
    <div className="min-h-dvh bg-background">
      <PageHeader
        title="Notifications"
        right={
          <button type="button" onClick={markAllRead} className="text-xs font-semibold text-ice">
            Mark all read
          </button>
        }
      />
      <div className="px-4 pb-6 pt-4">
        <Group title="Today" items={today} onOpen={markNotificationRead} />
        <Group title="Earlier" items={earlier} onOpen={markNotificationRead} />
      </div>
    </div>
  );
}

function Group({
  title,
  items,
  onOpen,
}: {
  title: string;
  items: { id: string; title: string; text: string; time: string; read: boolean; href: string }[];
  onOpen: (id: string) => void;
}) {
  if (!items.length) return null;
  return (
    <section className="mb-6">
      <h2 className="mb-2 font-display text-lg">{title}</h2>
      <div className="border border-border bg-card">
        {items.map((n, i) => (
          <Link
            key={n.id}
            to={n.href as "/"}
            onClick={() => onOpen(n.id)}
            className={cn("flex gap-3 px-4 py-3", i < items.length - 1 && "border-b border-border")}
          >
            <span className={cn("mt-1.5 h-2 w-2 shrink-0", n.read ? "bg-transparent" : "bg-ice")} />
            <div>
              <p className="text-sm font-semibold">{n.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{n.text}</p>
              <p className="mt-1 text-[11px] text-dim">{n.time}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
