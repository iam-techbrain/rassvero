import { Heart, Settings, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";

export function Header() {
  const {
    cartCount,
    wishlistCount,
    setCartOpen,
    setWishlistOpen,
    setSettingsOpen,
    settings,
    currentPath,
    navigate,
  } = useStore();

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

  return (
    <>
      {/* Top Announcement Ticker */}
      <div className="bg-[#111317] text-[#F4F5F7] py-2 px-4 text-[11px] sm:text-xs tracking-[0.14em] uppercase font-semibold flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap">
        <span className="bg-white/15 px-2 py-0.5 rounded text-[10px] font-bold">
          DROP 001 LIVE
        </span>
        <span className="truncate">
          Inaugural Collection • Use Code{" "}
          <strong className="font-mono text-white">NEWYEAR2027</strong> for 25% VIP Privilege
        </span>
        <span className="hidden md:inline-block text-white/60">
          • {settings.currency}
        </span>
      </div>

      {/* Architectural White Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[rgba(17,19,23,0.12)] shadow-[0_2px_16px_rgba(0,0,0,0.02)] py-3.5">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="flex items-center gap-2.5 shrink-0"
            title="Rassvero Official"
          >
            <img
              src="/assets/images/logo-clean.png"
              alt="Rassvero Official Logo"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </a>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.12em] text-[#555B68]">
            <button
              onClick={() => scrollTo("showcase")}
              className="hover:text-[#111317] transition-colors"
            >
              The Collection
            </button>
            <button
              onClick={() => scrollTo("vip-pass")}
              className="hover:text-[#111317] transition-colors"
            >
              VIP Access
            </button>
            <button
              onClick={() => scrollTo("pillars")}
              className="hover:text-[#111317] transition-colors"
            >
              Philosophy
            </button>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4F5F7] border border-[rgba(17,19,23,0.1)] text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111317]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>New Year 2027</span>
            </div>

            {/* Settings Button */}
            <button
              onClick={() => setSettingsOpen(true)}
              title="Store & Account Settings"
              aria-label="Open Settings"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(17,19,23,0.12)] bg-white text-[#111317] transition-all hover:bg-[#111317] hover:text-white"
            >
              <Settings className="h-4 w-4" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setWishlistOpen(true)}
              title="Saved Wishlist"
              aria-label="Open Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(17,19,23,0.12)] bg-white text-[#111317] transition-all hover:bg-[#111317] hover:text-white"
            >
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#111317] px-1 font-mono text-[10px] font-bold text-white ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setCartOpen(true)}
              title="Shopping Bag"
              aria-label="Open Shopping Bag"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(17,19,23,0.12)] bg-white text-[#111317] transition-all hover:bg-[#111317] hover:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#111317] px-1 font-mono text-[10px] font-bold text-white ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>

            <Button
              size="sm"
              onClick={() => scrollTo("vip-pass")}
              className="hidden sm:inline-flex rounded-full px-4 text-xs uppercase tracking-[0.1em]"
            >
              <span>VIP Pass</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}
