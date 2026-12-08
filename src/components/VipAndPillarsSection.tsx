import { ArrowUpRight, Check, Copy, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";

const PILLARS = [
  {
    num: "01 / DIRECT SOURCING",
    title: "Handpicked Ethical Mills",
    desc: "Direct collaborations with generational perfume houses, certified leather tanneries, and precision craftsmen.",
  },
  {
    num: "02 / UNBOXING EXPERIENCE",
    title: "Tamper-Proof Luxury",
    desc: "Climate-sealed presentation boxes with serialized authenticity certificates.",
  },
  {
    num: "03 / FRICTIONLESS PAYMENTS",
    title: "Safe and Seamless Checkout",
    desc: "Seamless checkout via UPI, Cards, Net Banking, and Cash on Delivery with full buyer protection.",
  },
  {
    num: "04 / SATISFACTION GUARANTEED",
    title: "7-Day Doorstep Returns",
    desc: "Easy doorstep pickups and instant refunds so you shop with absolute peace of mind.",
  },
];

export function VipAndPillarsSection() {
  const { applyPromoCode, setCartOpen, setWishlistOpen, setSettingsOpen, navigate, currentPath } =
    useStore();

  const scrollTo = (id: string) => {
    if (currentPath !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText("NEWYEAR2027");
    applyPromoCode("NEWYEAR2027");
    toast.success("Voucher NEWYEAR2027 Copied & Applied");
  };

  return (
    <>
      {/* VIP PASS SECTION */}
      <section id="vip-pass" className="py-16 bg-white border-y border-[rgba(17,19,23,0.08)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center rounded-[22px] border border-[rgba(17,19,23,0.12)] bg-[#FBFBFC] p-7 sm:p-12 shadow-subtle">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#555B68] mb-2">
                The Founder&apos;s Circle • New Year 2027
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111317] mb-3">
                Claim Your Inaugural New Year VIP Voucher
              </h3>
              <p className="text-sm sm:text-base text-[#555B68] leading-relaxed mb-6">
                As an inaugural founder, enjoy exclusive privileges reserved only for our
                earliest patrons. Activate your voucher code and lock in lifetime perks at
                checkout.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {[
                  "Flat 25% Off Entire Order",
                  "Zero Shipping Fees for Life",
                  "1-Hour Early Access on Jan 01",
                  "Priority Concierge Assistance",
                ].map((perk) => (
                  <div
                    key={perk}
                    className="flex items-center gap-2 text-xs font-semibold text-[#111317]"
                  >
                    <span className="h-5 w-5 rounded-full bg-[#111317] text-white flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{perk}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                onClick={handleCopyCode}
                className="rounded-xl text-xs uppercase tracking-[0.12em]"
              >
                <Copy className="h-4 w-4" />
                <span>Copy & Apply: NEWYEAR2027</span>
              </Button>
            </div>

            {/* VIP Card Visual */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-[20px] bg-white border border-[rgba(17,19,23,0.15)] p-7 sm:p-8 shadow-elevated text-center">
                <img
                  src="/assets/images/logo-clean.png"
                  alt="Rassvero Official Logo"
                  className="h-7 mx-auto mb-5 object-contain"
                />
                <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#555B68]">
                  INAUGURAL PATRON PASS
                </div>
                <div className="font-serif text-xl font-semibold text-[#111317] mt-1 mb-5">
                  VIP FOUNDING MEMBER
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  title="Click to copy & apply voucher code"
                  className="w-full flex items-center justify-center gap-3 py-3.5 px-5 rounded-xl bg-[#F4F5F7] border border-dashed border-[rgba(17,19,23,0.3)] hover:border-[#111317] transition-all cursor-pointer mb-3"
                >
                  <span className="font-mono text-xl font-bold tracking-[0.16em] text-[#111317]">
                    NEWYEAR2027
                  </span>
                  <Copy className="h-4 w-4 text-[#555B68]" />
                </button>

                <div className="text-[11px] text-[#555B68] font-medium">
                  25% Discount Automatically Applied at Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND PILLARS */}
      <section id="pillars" className="py-16 sm:py-20 bg-[#FBFBFC]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#555B68] mb-2">
              The Rassvero Standard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111317]">
              Crafted for Absolute Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="bg-white border border-[rgba(17,19,23,0.12)] rounded-[18px] p-6 hover:border-[#111317] transition-all duration-300"
              >
                <div className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#555B68] mb-3">
                  {pillar.num}
                </div>
                <h4 className="font-serif text-xl font-semibold text-[#111317] mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#555B68] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LUXURY ARCHITECTURAL FOOTER */}
      <footer className="bg-[#111317] text-white border-t border-white/10">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl font-semibold tracking-[0.08em] text-white">
                  RASSVERO
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] px-2.5 py-1 rounded bg-white/10 text-white/80">
                  Drop 001
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm">
                Curated solid perfumes, Swiss automatic horology, and Italian
                maroquinerie — crafted with monochrome precision for New Year 2027.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="https://www.instagram.com/rassvero2026/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-white/80 hover:bg-white hover:text-[#111317] transition-all"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61596748181516"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-white/80 hover:bg-white hover:text-[#111317] transition-all"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="mailto:contact@rassvero.com"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-white/80 hover:bg-white hover:text-[#111317] transition-all"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Concierge</span>
                </a>
              </div>
            </div>

            {/* Collections Column */}
            <div className="lg:col-span-2 space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/45">
                Collections
              </div>
              <ul className="space-y-2.5 text-xs text-white/75">
                {[
                  "Olfactory Studio",
                  "Horology Studio",
                  "Maroquinerie",
                  "Sartorial Atelier",
                ].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => scrollTo("showcase")}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Patron Services Column */}
            <div className="lg:col-span-3 space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/45">
                Patron Services
              </div>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="hover:text-white transition-colors"
                  >
                    Shopping Bag & Checkout
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setWishlistOpen(true)}
                    className="hover:text-white transition-colors"
                  >
                    Saved Wishlist
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="hover:text-white transition-colors"
                  >
                    Currency & Account Settings
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("vip-pass")}
                    className="hover:text-white transition-colors"
                  >
                    VIP Voucher (NEWYEAR2027)
                  </button>
                </li>
              </ul>
            </div>

            {/* Assurance Column */}
            <div className="lg:col-span-3 space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/45">
                House Assurance
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5 text-xs text-white/75">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <ShieldCheck className="h-4 w-4 text-white/80 shrink-0" />
                  <span>Serialized Authenticity</span>
                </div>
                <p className="text-[11px] text-white/55 leading-relaxed">
                  Safe & seamless checkout, complimentary priority shipping, and
                  7-day doorstep returns worldwide.
                </p>
                <div className="pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                  Launch • 01.01.2027 IST
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Credit Bar */}
          <div className="pt-7 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs">
            <div className="text-white/50 text-center lg:text-left">
              © 2026–2027 <span className="text-white/80 font-medium">Rassvero Inc.</span> All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-white/65">
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/terms-and-conditions");
                }}
                className="hover:text-white transition-colors"
              >
                Terms & Conditions
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/privacy-policy");
                }}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/shipping-and-returns"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/shipping-and-returns");
                }}
                className="hover:text-white transition-colors"
              >
                Shipping & Returns
              </a>
              <a
                href="/refund-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/refund-policy");
                }}
                className="hover:text-white transition-colors"
              >
                Refund Policy
              </a>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-[11px] text-white/70">
              <span>Developed by</span>
              <span className="font-semibold text-white tracking-wide">
                The Code Brains
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
