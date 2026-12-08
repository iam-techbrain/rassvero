import { useEffect, useState } from "react";
import { ArrowRight, Clock, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/context/StoreContext";

function computeRemaining() {
  const target = new Date("2027-01-01T00:00:00+05:30").getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState(computeRemaining);
  const { applyPromoCode, setCartOpen } = useStore();

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(computeRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[rgba(17,19,23,0.08)] bg-gradient-to-b from-white to-[#FBFBFC]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(17,19,23,0.12)] bg-[#F4F5F7] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#2B303A] mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Inaugural Collection • Drop 001</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#111317] tracking-[-0.02em] leading-[1.1] max-w-4xl mx-auto mb-5">
          The Pinnacle of Modern Luxury.
          <br />
          <em className="font-normal text-[#555B68]">Curated for New Year 2027.</em>
        </h1>

        <p className="text-[#555B68] text-base sm:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
          <strong className="text-[#111317] font-semibold">Rassvero</strong> presents sculptural
          solid perfumes, Swiss automatic horology, and Italian maroquinerie — crafted with
          timeless monochrome elegance.
        </p>

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <Button
            size="lg"
            className="rounded-full px-7 text-xs uppercase tracking-[0.12em]"
            onClick={() =>
              document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span>Shop Inaugural Fleet</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-7 text-xs uppercase tracking-[0.12em]"
            onClick={() => {
              applyPromoCode("NEWYEAR2027");
              setCartOpen(true);
            }}
          >
            <span>Apply VIP Code: NEWYEAR2027</span>
          </Button>
        </div>

        {/* Countdown Card */}
        <div className="max-w-2xl mx-auto bg-white border border-[rgba(17,19,23,0.12)] rounded-[18px] p-5 sm:p-6 shadow-subtle">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[rgba(17,19,23,0.08)] text-xs font-semibold uppercase tracking-[0.12em] text-[#555B68]">
            <div className="flex items-center gap-2 text-[#111317]">
              <Clock className="h-4 w-4" />
              <span>Official Global Launch</span>
            </div>
            <span className="font-mono text-[#555B68]">01.01.2027 • MIDNIGHT IST</span>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#F4F5F7] rounded-xl py-3.5 px-2 border border-[rgba(17,19,23,0.06)]"
              >
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#111317] tabular-nums">
                  {item.value}
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#555B68] font-semibold mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-5 pt-4 border-t border-[rgba(17,19,23,0.08)] text-xs text-[#555B68] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#111317]" />
              Flat 25% VIP Code: NEWYEAR2027
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#111317]" />
              Complimentary Priority Shipping
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
