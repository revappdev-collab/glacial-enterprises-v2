import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/kit";
import { type NotifPrefs } from "@/lib/mock-data";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/profile/preferences")({
  head: () => ({ meta: [{ title: "Notification Preferences · Glacial Enterprises" }] }),
  component: PreferencesScreen,
});

const ROWS: { key: keyof NotifPrefs; label: string }[] = [
  { key: "promotions", label: "Promotions & Offers" },
  { key: "creditAlerts", label: "Promo & Card Credit Alerts" },
  { key: "newMachine", label: "New Machine Nearby" },
  { key: "referrals", label: "Referral Updates" },
  { key: "announcements", label: "General Announcements" },
];

function PreferencesScreen() {
  const { prefs, togglePref } = useApp();

  return (
    <div className="min-h-dvh bg-background">
      <Header title="Notification Preferences" fallbackTo="/profile" />
      <div className="mx-4 border border-border bg-card">
        {ROWS.map((row, i) => (
          <label
            key={row.key}
            className={`flex items-center justify-between px-4 py-4 ${i < ROWS.length - 1 ? "border-b border-border" : ""}`}
          >
            <span className="text-sm font-medium">{row.label}</span>
            <button
              type="button"
              role="switch"
              aria-checked={prefs[row.key]}
              onClick={() => togglePref(row.key)}
              className={`relative h-6 w-11 rounded-none ${prefs[row.key] ? "bg-primary" : "bg-[#C5CDD6]"}`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 bg-white transition-transform ${prefs[row.key] ? "left-5" : "left-0.5"}`}
              />
            </button>
          </label>
        ))}
      </div>
    </div>
  );
}
