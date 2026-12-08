import { images } from "@/img/photos";
import { PROMO } from "./theme";

export function formatMoney(amount: number) {
  return `$${amount.toFixed(2)}`;
}

export type MachineCategory =
  | "gas_station"
  | "convenience"
  | "campground"
  | "marina"
  | "outdoor"
  | "commercial";

export type MachineStatus = "online" | "low_stock" | "maintenance";

export type Machine = {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  category: MachineCategory;
  status: MachineStatus;
  imageUrl: string;
  hours: string;
  icePriceLabel: string;
  waterPriceLabel: string;
  distanceMi: number;
};

export type CardStatus = "pending" | "shipped" | "active";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  avatar?: string;
  memberSince: string;
  cardBalance: number;
  cardStatus: CardStatus;
  cardLast4?: string;
  referralCode: string;
};

export type CreditType = "signup" | "referral" | "promo" | "reload" | "spend";

export type CreditLedgerEntry = {
  id: string;
  type: CreditType;
  amount: number;
  note: string;
  datetime: string;
};

/** Claimable promotional offers for registered app users (not points catalog). */
export type Offer = {
  id: string;
  name: string;
  description: string;
  creditAmount: number;
  imageUrl: string;
};

export type OfferClaim = {
  id: string;
  offerId: string;
  code: string;
  datetime: string;
  creditAdded: number;
};

export type Promotion = {
  id: string;
  title: string;
  body: string;
  expiry: string;
  imageUrl: string;
  href: string;
};

export type Coupon = {
  id: string;
  code: string;
  title: string;
  description: string;
  type: "percent" | "fixed";
  value: number;
  minSpend?: number;
  category?: "ice" | "water" | "combo";
  expires: string;
};

export type AppNotification = {
  id: string;
  title: string;
  text: string;
  time: string;
  group: "today" | "earlier";
  read: boolean;
  href: string;
};

export type Referral = {
  id: string;
  name: string;
  status: "pending" | "completed";
  credit: number;
};

export type NotifPrefs = {
  promotions: boolean;
  creditAlerts: boolean;
  newMachine: boolean;
  referrals: boolean;
  announcements: boolean;
};

export const CATEGORY_LABEL: Record<MachineCategory, string> = {
  gas_station: "Gas Station",
  convenience: "Convenience Store",
  campground: "Campground & RV Park",
  marina: "Marina",
  outdoor: "Outdoor Recreation",
  commercial: "Commercial Property",
};

export const CATEGORY_FILTERS: { id: "all" | MachineCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "gas_station", label: "Gas Stations" },
  { id: "convenience", label: "Convenience Stores" },
  { id: "campground", label: "Campgrounds & RV Parks" },
  { id: "marina", label: "Marinas" },
  { id: "outdoor", label: "Outdoor Recreation" },
  { id: "commercial", label: "Commercial Properties" },
];

export function cardStatusLabel(status: CardStatus) {
  if (status === "pending") return "Card shipping soon";
  if (status === "shipped") return "Card on the way";
  return "Card active";
}

export const seedUsers: User[] = [
  {
    id: "u1",
    firstName: "Alex",
    lastName: "Rivera",
    email: "alex@glacialenterprises.com",
    phone: "(805) 555-0148",
    password: "Glacial1",
    memberSince: "2026-03-12",
    cardBalance: 18.5,
    cardStatus: "active",
    cardLast4: "4821",
    referralCode: "GLACIAL-ALEX",
  },
];

export const seedMachines: Machine[] = [
  {
    id: "m1",
    name: "Oxnard 76 — Ventura Blvd",
    address: "1850 E Ventura Blvd",
    city: "Oxnard, CA 93036",
    lat: 34.2084,
    lng: -119.1632,
    category: "gas_station",
    status: "online",
    imageUrl: images.onboardVending,
    hours: "Available 24/7",
    icePriceLabel: formatMoney(3),
    waterPriceLabel: formatMoney(1.5),
    distanceMi: 0.6,
  },
  {
    id: "m2",
    name: "Channel Islands Harbor",
    address: "3900 Pelican Way",
    city: "Oxnard, CA 93035",
    lat: 34.1648,
    lng: -119.2231,
    category: "marina",
    status: "online",
    imageUrl: images.onboardRewards,
    hours: "Available 24/7",
    icePriceLabel: formatMoney(3),
    waterPriceLabel: formatMoney(1.5),
    distanceMi: 2.4,
  },
  {
    id: "m3",
    name: "Emma Wood Campground",
    address: "900 W Main St",
    city: "Ventura, CA 93001",
    lat: 34.2912,
    lng: -119.3374,
    category: "campground",
    status: "low_stock",
    imageUrl: images.photoCampground,
    hours: "Available 24/7",
    icePriceLabel: formatMoney(3),
    waterPriceLabel: formatMoney(3.5),
    distanceMi: 8.1,
  },
  {
    id: "m4",
    name: "Camarillo Corner Market",
    address: "740 Ventura Blvd",
    city: "Camarillo, CA 93010",
    lat: 34.2164,
    lng: -119.0376,
    category: "convenience",
    status: "online",
    imageUrl: images.machine,
    hours: "Available 24/7",
    icePriceLabel: formatMoney(3),
    waterPriceLabel: formatMoney(1.5),
    distanceMi: 9.3,
  },
  {
    id: "m5",
    name: "Port Hueneme Recreation",
    address: "550 E Port Hueneme Rd",
    city: "Port Hueneme, CA 93041",
    lat: 34.1478,
    lng: -119.1951,
    category: "outdoor",
    status: "online",
    imageUrl: images.onboardVending,
    hours: "Available 24/7",
    icePriceLabel: formatMoney(3),
    waterPriceLabel: formatMoney(1.5),
    distanceMi: 4.2,
  },
  {
    id: "m6",
    name: "Telephone Road Plaza",
    address: "4500 Telephone Rd",
    city: "Ventura, CA 93003",
    lat: 34.2671,
    lng: -119.2148,
    category: "commercial",
    status: "maintenance",
    imageUrl: images.mascotFull,
    hours: "Available 24/7",
    icePriceLabel: formatMoney(3),
    waterPriceLabel: formatMoney(1.5),
    distanceMi: 6.8,
  },
  {
    id: "m7",
    name: "McGrath RV Park",
    address: "2211 Harbor Blvd",
    city: "Oxnard, CA 93035",
    lat: 34.2215,
    lng: -119.2488,
    category: "campground",
    status: "online",
    imageUrl: images.photoRv,
    hours: "Available 24/7",
    icePriceLabel: formatMoney(3),
    waterPriceLabel: formatMoney(3.5),
    distanceMi: 3.7,
  },
];

export const seedLedger: CreditLedgerEntry[] = [
  {
    id: "l1",
    type: "signup",
    amount: PROMO.signupCredit,
    note: "Welcome signup bonus",
    datetime: "2026-03-12T10:00:00",
  },
  {
    id: "l2",
    type: "referral",
    amount: PROMO.referralCredit,
    note: "Referral — Jordan P. signed up",
    datetime: "2026-04-02T14:20:00",
  },
  {
    id: "l3",
    type: "promo",
    amount: 3,
    note: "Limited-time promo credit",
    datetime: "2026-06-15T09:00:00",
  },
  {
    id: "l4",
    type: "reload",
    amount: 10,
    note: "Card reload",
    datetime: "2026-08-01T12:00:00",
  },
  {
    id: "l5",
    type: "referral",
    amount: PROMO.referralCredit,
    note: "Referral — Priya M. signed up",
    datetime: "2026-08-20T16:45:00",
  },
];

export const seedOffers: Offer[] = [
  {
    id: "o1",
    name: "Weekend ice credit",
    description: `Add ${formatMoney(2)} promo credit to your prepaid card`,
    creditAmount: 2,
    imageUrl: images.onboardIceBags,
  },
  {
    id: "o2",
    name: "App exclusive — $3 credit",
    description: `Registered members get ${formatMoney(3)} loaded this month`,
    creditAmount: 3,
    imageUrl: images.photoWater,
  },
  {
    id: "o3",
    name: "Harbor special",
    description: `Marina promo — ${formatMoney(1.5)} card credit`,
    creditAmount: 1.5,
    imageUrl: images.onboardRewards,
  },
];

export const seedPromotions: Promotion[] = [
  {
    id: "pr1",
    title: "Signup bonus — $5 on your prepaid card",
    body: "Create an account and get a physical prepaid card plus a welcome credit loaded for you.",
    expiry: "2026-12-31",
    imageUrl: images.onboardVending,
    href: "/wallet",
  },
  {
    id: "pr2",
    title: "Invite a friend, both get $5",
    body: "Share your referral code. When they sign up, you both receive promotional credit on your prepaid cards.",
    expiry: "2026-12-31",
    imageUrl: images.onboardIceBags,
    href: "/referral",
  },
  {
    id: "pr3",
    title: "Harbor happy hour — exclusive discount",
    body: "Marina locations only. Limited-time perk for registered app customers with a prepaid card.",
    expiry: "2026-09-15",
    imageUrl: images.onboardRewards,
    href: "/machines/m2",
  },
];

export const seedCoupons: Coupon[] = [
  {
    id: "c1",
    code: "WELCOME",
    title: "Welcome $1 off",
    description: "$1 off any ice or water purchase — exclusive for app members.",
    type: "fixed",
    value: 1,
    expires: "2026-12-31",
  },
  {
    id: "c2",
    code: "GLACIAL10",
    title: "10% off",
    description: "10% off your order. No minimum. App exclusive.",
    type: "percent",
    value: 10,
    expires: "2026-12-31",
  },
  {
    id: "c3",
    code: "ICE2OFF",
    title: "$2 off ice",
    description: "$2 off ice items. Spend $3 or more.",
    type: "fixed",
    value: 2,
    minSpend: 3,
    category: "ice",
    expires: "2026-11-30",
  },
  {
    id: "c4",
    code: "WATER15",
    title: "15% off water",
    description: "15% off water fills — special for registered users.",
    type: "percent",
    value: 15,
    category: "water",
    expires: "2026-10-31",
  },
];

export function couponLabel(coupon: Coupon) {
  return coupon.type === "percent" ? `${coupon.value}% off` : `${formatMoney(coupon.value)} off`;
}

export const seedNotifications: AppNotification[] = [
  {
    id: "n1",
    title: "Limited-time: $3 promo credit",
    text: "App members get $3 loaded onto their prepaid card this weekend only.",
    time: "2 hours ago",
    group: "today",
    read: false,
    href: "/promotions",
  },
  {
    id: "n2",
    title: "Your prepaid card is on the way",
    text: "Use it at any Glacial machine once it arrives. Watch for promo credits in your wallet.",
    time: "This morning",
    group: "today",
    read: false,
    href: "/wallet",
  },
  {
    id: "n3",
    title: "Get $2 off your next purchase",
    text: "Exclusive discount for registered app customers — limited time.",
    time: "Yesterday",
    group: "earlier",
    read: false,
    href: "/promotions",
  },
  {
    id: "n4",
    title: "New machine nearby",
    text: "A Glacial Enterprises machine is now online at McGrath RV Park.",
    time: "3 days ago",
    group: "earlier",
    read: true,
    href: "/machines/m7",
  },
];

export const seedReferrals: Referral[] = [
  { id: "rf1", name: "Jordan P.", status: "completed", credit: PROMO.referralCredit },
  { id: "rf2", name: "Sam K.", status: "pending", credit: 0 },
  { id: "rf3", name: "Priya M.", status: "completed", credit: PROMO.referralCredit },
];

export const ONBOARDING = [
  {
    title: "Chilled To Perfection, Wherever You Go",
    body: "Locate Glacial Enterprises ice and water vending machines near you — available 24/7 at gas stations, campgrounds, marinas, and more.",
    image: images.onboardVending,
    alt: "Glacial Enterprises ice and water vending machine at a gas station",
  },
  {
    title: "Sign Up. Get Your Prepaid Card.",
    body: "Join the app, receive a physical prepaid card delivered to you, and use it at your nearest Glacial machine — plus a welcome credit to get started.",
    image: images.onboardIceBags,
    alt: "Fresh bags of cubed ice from a vending machine",
  },
  {
    title: "Offers, Referrals & Exclusive Deals",
    body: "Get signup bonuses, referral rewards, exclusive discounts, and push alerts for limited-time promotions — all for registered app customers.",
    image: images.onboardRewards,
    alt: "Customer picking up ice and water at a marina machine",
  },
] as const;

export const DEFAULT_PREFS: NotifPrefs = {
  promotions: true,
  creditAlerts: true,
  newMachine: true,
  referrals: true,
  announcements: true,
};

export function machineById(id: string) {
  return seedMachines.find((m) => m.id === id);
}

export function statusLabel(status: MachineStatus) {
  if (status === "online") return "Available";
  if (status === "low_stock") return "Low Stock";
  return "Maintenance";
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function monthLabel(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function initials(first: string, last: string) {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}

export function makeReferralCode(first: string, last: string) {
  const base = `${first}${last}`.replace(/[^a-zA-Z]/g, "").slice(0, 8).toUpperCase();
  return `GLACIAL-${base || "MEMBER"}`;
}
