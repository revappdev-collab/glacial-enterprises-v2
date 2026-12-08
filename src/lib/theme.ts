/** Glacial Enterprises brand tokens — use these instead of raw hex in components. */
export const BRAND = {
  primary: "#0000FF",
  ice: "#40FFFF",
  white: "#FFFFFF",
  ink: "#0B1220",
  mist: "#F7FCFF",
  headingFont: "'Address Sans Pro', 'Inter', sans-serif",
  bodyFont: "'Inter', ui-sans-serif, system-ui, sans-serif",
  company: "Glacial Enterprises",
  tagline: "Chilled To Perfection",
  phone: "805-341-9551",
  email: "glacialenterprises@hotmail.com",
  website: "https://glacialenterprises.com/",
  address: "2711 Volcano Court, Oxnard, CA 93030",
} as const;

/** Promotional rewards / prepaid card incentives (not purchase-tracked loyalty). */
export const PROMO = {
  signupCredit: 5,
  referralCredit: 5,
  guestSeedBalance: 15,
} as const;
