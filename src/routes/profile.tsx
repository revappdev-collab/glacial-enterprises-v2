import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  ChevronRight,
  CreditCard,
  Heart,
  HelpCircle,
  LogOut,
  MapPin,
  ScrollText,
  Ticket,
  UserRound,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/TopHeader";
import { Row } from "@/components/kit";
import { formatDate, formatMoney, initials } from "@/lib/mock-data";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile · Glacial Enterprises" }] }),
  component: ProfileScreen,
});

function ProfileScreen() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <div className="min-h-dvh bg-background">
      <PageHeader title="Profile" />
      <div className="px-4 pt-5">
        <div className="flex items-center gap-3 border border-border bg-card p-4">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden bg-primary font-display text-lg text-white">
            {user.avatar ? <img src={user.avatar} alt="" className="h-full w-full object-cover" /> : initials(user.firstName, user.lastName)}
          </div>
          <div className="min-w-0">
            <p className="font-display text-xl">
              {user.firstName} {user.lastName}
            </p>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            <p className="text-xs text-muted-foreground">{user.phone}</p>
            <p className="mt-1 text-xs text-primary">
              Member since {formatDate(user.memberSince)} · Card {formatMoney(user.cardBalance)}
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-hidden border border-border">
          <Row icon={<UserRound size={18} />} label="Edit Profile" to="/profile/edit" />
          <Row icon={<CreditCard size={18} />} label="Prepaid Card" to="/wallet" />
          <Row icon={<Heart size={18} />} label="Favorite Locations" to="/profile/favorites" />
          <Row icon={<Bell size={18} />} label="Notification Preferences" to="/profile/preferences" />
          <Row icon={<Ticket size={18} />} label="Exclusive Discounts" to="/coupons" />
          <Row icon={<MapPin size={18} />} label="Find Nearby Machines" to="/map" />
          <Row icon={<Users size={18} />} label="Referral Program" to="/referral" />
          <Row icon={<HelpCircle size={18} />} label="Help / Support" to="/help" />
          <Row icon={<ScrollText size={18} />} label="Terms & Privacy" to="/terms" />
          <button
            type="button"
            onClick={() => {
              logout();
              void navigate({ to: "/login" });
            }}
            className="flex w-full items-center gap-3 bg-card px-4 py-4 text-left"
          >
            <span className="text-primary">
              <LogOut size={18} />
            </span>
            <span className="flex-1 text-sm font-medium">Log Out</span>
            <ChevronRight size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
