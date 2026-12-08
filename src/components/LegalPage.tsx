import { ArrowLeft, FileText, Lock, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type LegalRoute =
  | "/terms-and-conditions"
  | "/privacy-policy"
  | "/shipping-and-returns"
  | "/refund-policy";

interface LegalPageProps {
  route: LegalRoute;
  onNavigate: (path: string) => void;
}

const LEGAL_DATA: Record<
  LegalRoute,
  {
    title: string;
    eyebrow: string;
    updated: string;
    icon: typeof FileText;
    sections: { heading: string; body: string }[];
  }
> = {
  "/terms-and-conditions": {
    title: "Terms and Conditions",
    eyebrow: "Rassvero Legal • House Governance",
    updated: "Effective January 01, 2027",
    icon: FileText,
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "By accessing Rassvero (rassvero.com), placing an allocation reservation, or completing a purchase from Drop 001, you agree to be bound by these Terms and Conditions and all applicable Indian and international commerce regulations.",
      },
      {
        heading: "2. Inaugural Drop 001 Allocations",
        body: "All limited-edition pieces — including numbered Chronographe Obsidian 40mm timepieces (01/50), solid perfumes, leather goods, and sartorial garments — are subject to availability. Voucher code NEWYEAR2027 grants a flat 25% inaugural patron privilege on eligible items.",
      },
      {
        heading: "3. Pricing, Currency & Taxes",
        body: "Displayed prices are inclusive of applicable GST within India. Currency conversions (USD, EUR) shown via Patron Settings are indicative; final settlement is processed transparently at checkout.",
      },
      {
        heading: "4. Authenticity & Intellectual Property",
        body: "Every Rassvero piece ships with a serialized authenticity certificate. All trademarks, formulations, product photography, and monochrome design systems remain the exclusive property of Rassvero Inc.",
      },
    ],
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    eyebrow: "Rassvero Legal • Patron Confidentiality",
    updated: "Effective January 01, 2027",
    icon: Lock,
    sections: [
      {
        heading: "1. Information We Collect",
        body: "We collect only the information required to fulfill your luxury orders and VIP Pass privileges: your name, email address, delivery coordinates, phone number, and order preferences.",
      },
      {
        heading: "2. Local Storage & Session Preferences",
        body: "Your Shopping Bag, Saved Wishlist, preferred display currency, and VIP voucher state are stored locally in your browser so your curated selection remains intact across visits.",
      },
      {
        heading: "3. Payment Security",
        body: "Rassvero never stores raw card numbers, CVVs, or UPI PINs. All transactions are processed over 256-bit TLS-encrypted payment gateways compliant with PCI-DSS standards.",
      },
      {
        heading: "4. Zero Third-Party Data Sale",
        body: "We treat patron confidentiality as a core luxury standard. Your contact details are never sold, rented, or shared with external marketing brokers. For privacy requests, contact contact@rassvero.com.",
      },
    ],
  },
  "/shipping-and-returns": {
    title: "Shipping and 7-Day Returns",
    eyebrow: "Rassvero Concierge • Logistics",
    updated: "Effective January 01, 2027",
    icon: Truck,
    sections: [
      {
        heading: "1. Complimentary Priority Shipping",
        body: "All Inaugural Drop 001 orders qualify for complimentary insured priority shipping. Orders are dispatched in climate-sealed, tamper-proof presentation boxes within 24–48 business hours.",
      },
      {
        heading: "2. Real-Time Concierge Tracking",
        body: "Once dispatched, you receive live courier tracking coordinates via email and SMS (if enabled in Patron Settings).",
      },
      {
        heading: "3. 7-Day Doorstep Returns",
        body: "If a piece does not meet your expectations, request a complimentary doorstep pickup within 7 days of delivery. Items must be unused, unworn, and accompanied by original tamper-proof seals and authenticity certificates.",
      },
      {
        heading: "4. Solid Perfume & Hygiene Seal",
        body: "For olfactory hygiene, solid perfume compacts may only be returned if the inner botanical wax seal remains unbroken and unused.",
      },
    ],
  },
  "/refund-policy": {
    title: "Refund and Cancellation Policy",
    eyebrow: "Rassvero Concierge • Buyer Protection",
    updated: "Effective January 01, 2027",
    icon: RefreshCw,
    sections: [
      {
        heading: "1. Order Cancellations",
        body: "Orders may be cancelled anytime prior to dispatch by emailing contact@rassvero.com with your Order ID (e.g., RSV-xxxxxx) for an immediate full reversal.",
      },
      {
        heading: "2. Instant Refund Processing",
        body: "Upon doorstep pickup verification, refunds are initiated within 24 hours back to your original payment method (UPI, Card, or Net Banking). Bank settlement typically completes within 3–5 business days.",
      },
      {
        heading: "3. Cash on Delivery (COD) Refunds",
        body: "For COD orders, refunds are credited securely via instant UPI transfer or NEFT to your verified bank account.",
      },
      {
        heading: "4. Damaged or Incorrect Delivery",
        body: "In the rare event of transit damage, share an unboxing photo within 48 hours of delivery for an immediate priority replacement at zero cost.",
      },
    ],
  },
};

const POLICY_TABS: { path: LegalRoute; label: string }[] = [
  { path: "/terms-and-conditions", label: "Terms & Conditions" },
  { path: "/privacy-policy", label: "Privacy Policy" },
  { path: "/shipping-and-returns", label: "Shipping & Returns" },
  { path: "/refund-policy", label: "Refund Policy" },
];

export function LegalPage({ route, onNavigate }: LegalPageProps) {
  const doc = LEGAL_DATA[route];
  const Icon = doc.icon;

  return (
    <section className="py-12 sm:py-16 bg-[#FBFBFC] min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("/")}
            className="rounded-full text-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Storefront</span>
          </Button>
          <span className="font-mono text-[11px] text-[#555B68]">
            rassvero.com{route}
          </span>
        </div>

        {/* Policy Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8">
          {POLICY_TABS.map((tab) => (
            <button
              key={tab.path}
              type="button"
              onClick={() => onNavigate(tab.path)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all",
                route === tab.path
                  ? "bg-[#111317] text-white border-[#111317]"
                  : "bg-white text-[#555B68] border-[rgba(17,19,23,0.12)] hover:border-[#111317] hover:text-[#111317]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Document Card */}
        <div className="bg-white border border-[rgba(17,19,23,0.12)] rounded-[22px] p-7 sm:p-10 shadow-subtle">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-11 w-11 rounded-2xl bg-[#F4F5F7] border border-[rgba(17,19,23,0.08)] flex items-center justify-center text-[#111317]">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#555B68]">
                {doc.eyebrow}
              </div>
              <div className="text-xs text-[#8E95A5]">{doc.updated}</div>
            </div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111317] mb-8">
            {doc.title}
          </h1>

          <div className="space-y-6">
            {doc.sections.map((sec) => (
              <div
                key={sec.heading}
                className="pb-6 border-b border-[rgba(17,19,23,0.08)] last:border-none last:pb-0"
              >
                <h2 className="font-serif text-lg font-semibold text-[#111317] mb-2">
                  {sec.heading}
                </h2>
                <p className="text-sm text-[#555B68] leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[rgba(17,19,23,0.1)] flex flex-wrap items-center justify-between gap-4 text-xs text-[#555B68]">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#111317]" />
              Rassvero Inc. Legal & Compliance
            </span>
            <a
              href="mailto:contact@rassvero.com"
              className="font-semibold text-[#111317] underline underline-offset-4"
            >
              contact@rassvero.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
