import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { clearStorage, readStorage, writeStorage } from "./storage";
import {
  DEFAULT_PREFS,
  makeReferralCode,
  seedLedger,
  seedMachines,
  seedNotifications,
  formatMoney,
  seedCoupons,
  seedOffers,
  seedPromotions,
  seedReferrals,
  seedUsers,
  type AppNotification,
  type Coupon,
  type CreditLedgerEntry,
  type Machine,
  type NotifPrefs,
  type Offer,
  type OfferClaim,
  type Promotion,
  type Referral,
  type User,
} from "./mock-data";
import { PROMO } from "./theme";

export type Toast = { id: number; title: string; body?: string };

type Store = {
  ready: boolean;
  user: User | null;
  users: User[];
  onboarded: boolean;
  markOnboarded: () => void;
  login: (email: string, password: string) => { ok: true } | { ok: false; reason: "invalid" };
  register: (input: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    referralCode?: string;
  }) => { ok: true } | { ok: false; reason: "exists" };
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  machines: Machine[];
  favorites: string[];
  toggleFavorite: (machineId: string) => void;
  coupons: Coupon[];
  usedCouponCodes: string[];
  markCouponUsed: (code: string) => void;
  ledger: CreditLedgerEntry[];
  offers: Offer[];
  claims: OfferClaim[];
  claimOffer: (offerId: string) => { ok: true; claim: OfferClaim } | { ok: false; reason: "claimed" | "missing" };
  promotions: Promotion[];
  notifications: AppNotification[];
  markAllRead: () => void;
  markNotificationRead: (id: string) => void;
  unreadCount: number;
  referrals: Referral[];
  prefs: NotifPrefs;
  togglePref: (key: keyof NotifPrefs) => void;
  toasts: Toast[];
  pushToast: (title: string, body?: string) => void;
  dismissToast: (id: number) => void;
  activateCard: () => void;
};

const Ctx = createContext<Store | null>(null);

function loadSessionUser(users: User[]): User | null {
  const raw = readStorage("session-user");
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<User> & { points?: number };
      if (parsed && typeof parsed.id === "string") {
        return {
          id: parsed.id,
          firstName: parsed.firstName ?? "Guest",
          lastName: parsed.lastName ?? "Member",
          email: parsed.email ?? "guest@glacialenterprises.com",
          phone: parsed.phone ?? "",
          password: parsed.password ?? "",
          avatar: parsed.avatar,
          memberSince: parsed.memberSince ?? new Date().toISOString().slice(0, 10),
          cardBalance: parsed.cardBalance ?? (typeof parsed.points === "number" ? parsed.points / 10 : PROMO.signupCredit),
          cardStatus: parsed.cardStatus ?? "active",
          cardLast4: parsed.cardLast4,
          referralCode: parsed.referralCode ?? "GLACIAL-GUEST",
        };
      }
    } catch {
      /* fall through */
    }
  }
  const id = readStorage("session");
  if (!id) return null;
  return users.find((u) => u.id === id) ?? null;
}

function persistUser(user: User | null) {
  if (!user) {
    clearStorage("session");
    clearStorage("session-user");
    return;
  }
  writeStorage("session", user.id);
  writeStorage("session-user", JSON.stringify(user));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [users, setUsers] = useState<User[]>(seedUsers);
  const [user, setUser] = useState<User | null>(null);
  const [onboarded, setOnboarded] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(["m1", "m2"]);
  const [ledger, setLedger] = useState(seedLedger);
  const [claims, setClaims] = useState<OfferClaim[]>([]);
  const [referrals, setReferrals] = useState(seedReferrals);
  const [notifications, setNotifications] = useState(seedNotifications);
  const [prefs, setPrefs] = useState<NotifPrefs>(DEFAULT_PREFS);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [usedCouponCodes, setUsedCouponCodes] = useState<string[]>([]);

  useEffect(() => {
    setUser(loadSessionUser(seedUsers));
    setOnboarded(readStorage("onboarded") === "1");
    const raw = readStorage("favorites");
    if (raw) {
      try {
        setFavorites(JSON.parse(raw) as string[]);
      } catch {
        /* keep defaults */
      }
    }
    const used = readStorage("used-coupons");
    if (used) {
      try {
        setUsedCouponCodes(JSON.parse(used) as string[]);
      } catch {
        /* keep empty */
      }
    }
    setReady(true);
  }, []);

  const value = useMemo<Store>(() => {
    const pushToast = (title: string, body?: string) => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, title, body }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
    };

    const applyUser = (next: User | null) => {
      setUser(next);
      persistUser(next);
    };

    const addCredit = (entry: Omit<CreditLedgerEntry, "id">, nextUser: User) => {
      setLedger((list) => [{ ...entry, id: `l${Date.now()}` }, ...list]);
      const updated = { ...nextUser, cardBalance: Math.round((nextUser.cardBalance + entry.amount) * 100) / 100 };
      applyUser(updated);
      setUsers((list) => list.map((u) => (u.id === updated.id ? updated : u)));
      return updated;
    };

    return {
      ready,
      user,
      users,
      onboarded,
      markOnboarded: () => {
        setOnboarded(true);
        writeStorage("onboarded", "1");
      },
      login: (email, password) => {
        const found =
          users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password) ??
          users[0] ??
          null;
        if (found) {
          applyUser(found);
        } else {
          applyUser({
            id: `u${Date.now()}`,
            firstName: "Guest",
            lastName: "Member",
            email: email.trim() || "guest@glacialenterprises.com",
            phone: "",
            password,
            memberSince: new Date().toISOString().slice(0, 10),
            cardBalance: PROMO.guestSeedBalance,
            cardStatus: "active",
            cardLast4: "0000",
            referralCode: "GLACIAL-GUEST",
          });
        }
        writeStorage("onboarded", "1");
        setOnboarded(true);
        return { ok: true };
      },
      register: (input) => {
        const existing = users.find((u) => u.email.toLowerCase() === input.email.trim().toLowerCase());
        if (existing) {
          applyUser(existing);
          writeStorage("onboarded", "1");
          setOnboarded(true);
          return { ok: true };
        }
        const parts = input.fullName.trim().split(/\s+/);
        const firstName = parts[0] || "Member";
        const lastName = parts.slice(1).join(" ") || "Guest";
        const usedReferral = Boolean(input.referralCode?.trim());
        const signupTotal = PROMO.signupCredit + (usedReferral ? PROMO.referralCredit : 0);
        const created: User = {
          id: `u${Date.now()}`,
          firstName,
          lastName,
          email: input.email.trim().toLowerCase() || "guest@glacialenterprises.com",
          phone: input.phone.trim(),
          password: input.password,
          memberSince: new Date().toISOString().slice(0, 10),
          cardBalance: signupTotal,
          cardStatus: "pending",
          referralCode: makeReferralCode(firstName, lastName),
        };
        setUsers((list) => [...list, created]);
        applyUser(created);
        const now = new Date().toISOString();
        setLedger((list) => [
          {
            id: `l${Date.now()}`,
            type: "signup",
            amount: PROMO.signupCredit,
            note: "Welcome signup bonus",
            datetime: now,
          },
          ...(usedReferral
            ? [
                {
                  id: `l${Date.now() + 1}`,
                  type: "referral" as const,
                  amount: PROMO.referralCredit,
                  note: "Referral signup bonus",
                  datetime: now,
                },
              ]
            : []),
          ...list,
        ]);
        if (usedReferral) {
          setReferrals((list) => [
            {
              id: `rf${Date.now()}`,
              name: `${firstName} ${lastName[0] ?? ""}.`,
              status: "completed",
              credit: PROMO.referralCredit,
            },
            ...list,
          ]);
        }
        writeStorage("onboarded", "1");
        setOnboarded(true);
        pushToast("Welcome!", `${formatMoney(signupTotal)} promo credit added — prepaid card shipping soon`);
        return { ok: true };
      },
      logout: () => {
        applyUser(null);
      },
      updateUser: (patch) => {
        if (!user) return;
        const next = { ...user, ...patch };
        applyUser(next);
        setUsers((list) => list.map((u) => (u.id === next.id ? next : u)));
      },
      machines: seedMachines,
      favorites,
      toggleFavorite: (machineId) => {
        setFavorites((list) => {
          const next = list.includes(machineId) ? list.filter((id) => id !== machineId) : [...list, machineId];
          writeStorage("favorites", JSON.stringify(next));
          return next;
        });
      },
      coupons: seedCoupons,
      usedCouponCodes,
      markCouponUsed: (code) => {
        const key = code.toUpperCase();
        setUsedCouponCodes((list) => {
          const next = list.includes(key) ? list : [...list, key];
          writeStorage("used-coupons", JSON.stringify(next));
          return next;
        });
      },
      ledger,
      offers: seedOffers,
      claims,
      claimOffer: (offerId) => {
        const offer = seedOffers.find((o) => o.id === offerId);
        if (!offer || !user) return { ok: false, reason: "missing" };
        if (claims.some((c) => c.offerId === offerId)) return { ok: false, reason: "claimed" };
        const claim: OfferClaim = {
          id: `oc${Date.now()}`,
          offerId,
          code: `GE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
          datetime: new Date().toISOString(),
          creditAdded: offer.creditAmount,
        };
        setClaims((list) => [claim, ...list]);
        addCredit(
          {
            type: "promo",
            amount: offer.creditAmount,
            note: `Claimed ${offer.name}`,
            datetime: claim.datetime,
          },
          user,
        );
        pushToast("Promo claimed", `${formatMoney(offer.creditAmount)} added to your prepaid card`);
        return { ok: true, claim };
      },
      promotions: seedPromotions,
      notifications,
      markAllRead: () => setNotifications((list) => list.map((n) => ({ ...n, read: true }))),
      markNotificationRead: (id) =>
        setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n))),
      unreadCount: notifications.filter((n) => !n.read).length,
      referrals,
      prefs,
      togglePref: (key) => setPrefs((p) => ({ ...p, [key]: !p[key] })),
      toasts,
      pushToast,
      dismissToast: (id) => setToasts((t) => t.filter((x) => x.id !== id)),
      activateCard: () => {
        if (!user) return;
        const next: User = {
          ...user,
          cardStatus: "active",
          cardLast4: user.cardLast4 ?? String(Math.floor(1000 + Math.random() * 9000)),
        };
        applyUser(next);
        setUsers((list) => list.map((u) => (u.id === next.id ? next : u)));
        pushToast("Card activated", "Your prepaid card is ready to use at Glacial machines");
      },
    };
  }, [ready, users, user, onboarded, favorites, ledger, claims, referrals, notifications, prefs, toasts, usedCouponCodes]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
