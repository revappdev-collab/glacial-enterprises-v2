import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, Gift, Home, MapPin, User } from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/map", label: "Nearby", icon: MapPin },
  { to: "/wallet", label: "Card", icon: Gift },
  { to: "/notifications", label: "Alerts", icon: Bell },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { unreadCount } = useApp();

  return (
    <nav className="sticky bottom-0 z-40 border-t border-border bg-primary pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1">
      <ul className="grid grid-cols-5">
        {TABS.map((tab) => {
          const active = pathname === tab.to || pathname.startsWith(`${tab.to}/`);
          const Icon = tab.icon;
          return (
            <li key={tab.to}>
              <Link
                to={tab.to}
                className="flex flex-col items-center gap-0.5 px-1 py-1.5"
                aria-current={active ? "page" : undefined}
              >
                <span
                  className={cn(
                    "relative flex h-8 w-8 items-center justify-center rounded-none",
                    active ? "bg-white" : "bg-transparent",
                  )}
                >
                  <Icon
                    size={20}
                    strokeWidth={2}
                    className={active ? "fill-primary text-primary" : "text-white"}
                  />
                  {tab.to === "/notifications" && unreadCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 min-w-4 bg-ice px-1 text-center text-[9px] font-bold leading-4 text-ink">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </span>
                <span className={cn("text-[10px] font-semibold", active ? "text-ice" : "text-white/80")}>
                  {tab.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
