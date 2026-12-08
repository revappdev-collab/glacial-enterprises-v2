import { Link } from "@tanstack/react-router";
import { Bell, UserRound } from "lucide-react";
import { useApp } from "@/lib/store";
import { initials } from "@/lib/mock-data";
import { BrandLogo } from "./BrandLogo";

export function TopHeader() {
  const { user, unreadCount } = useApp();
  const name = user ? initials(user.firstName, user.lastName) : "GE";

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 bg-primary px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <BrandLogo variant="white" className="h-9 flex-1 justify-start" imgClassName="h-9 w-auto max-w-[180px]" />
      <Link to="/notifications" aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center text-white">
        <Bell size={20} strokeWidth={2} />
        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-none bg-ice" />
        )}
      </Link>
      <Link
        to="/profile"
        aria-label="Profile"
        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-none border border-white/40 bg-white/10 text-[11px] font-bold text-white"
      >
        {user?.avatar ? <img src={user.avatar} alt="" className="h-full w-full object-cover" /> : <UserRound size={18} strokeWidth={2} />}
        <span className="sr-only">{name}</span>
      </Link>
    </header>
  );
}

export function PageHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 bg-primary px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] text-white">
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-xl">{title}</h1>
        {subtitle && <p className="truncate text-xs text-white/75">{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}
