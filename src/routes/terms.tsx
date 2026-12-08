import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/kit";
import { BRAND, PROMO } from "@/lib/theme";
import { formatMoney } from "@/lib/mock-data";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Privacy · Glacial Enterprises" }] }),
  component: TermsScreen,
});

function TermsScreen() {
  return (
    <div className="min-h-dvh bg-background pb-8">
      <Header title="Terms & Privacy" fallbackTo="/profile" />
      <div className="space-y-4 px-4 text-sm leading-relaxed text-muted-foreground">
        <p>
          {BRAND.company} offers a promotional rewards program for registered app customers. After signup, eligible
          members may receive a physical prepaid card delivered to them for use at participating Glacial ice and water
          vending machines.
        </p>
        <p>
          Promotional credits (including signup bonuses of {formatMoney(PROMO.signupCredit)}, referral rewards of{" "}
          {formatMoney(PROMO.referralCredit)}, exclusive discounts, and special offers) may be manually allocated by{" "}
          {BRAND.company} onto a member&apos;s registered prepaid card. Credits and offers are not earned through
          automatic purchase tracking from machines.
        </p>
        <p>
          Promotions, referral bonuses, coupons, and push notifications for limited-time offers are issued by{" "}
          {BRAND.company} and may be changed or paused. Machine availability, pricing, and inventory are controlled at
          each location.
        </p>
        <p>
          Personal information (name, email, phone, shipping details for prepaid cards) is used to operate the
          promotional program and send the notification types you enable. Contact {BRAND.email} or {BRAND.phone} to
          request account updates.
        </p>
      </div>
    </div>
  );
}
