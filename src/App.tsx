import { Toaster } from "sonner";
import { StoreProvider, useStore } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { CartSheet } from "@/components/CartSheet";
import { WishlistSheet } from "@/components/WishlistSheet";
import { SettingsSheet } from "@/components/SettingsSheet";
import { VipAndPillarsSection } from "@/components/VipAndPillarsSection";
import { LegalPage, LegalRoute } from "@/components/LegalPage";

const LEGAL_ROUTES: LegalRoute[] = [
  "/terms-and-conditions",
  "/privacy-policy",
  "/shipping-and-returns",
  "/refund-policy",
];

function StoreLayout() {
  const { currentPath, navigate } = useStore();
  const isLegalPage = LEGAL_ROUTES.includes(currentPath as LegalRoute);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFC] text-[#111317]">
      <Header />
      <main className="flex-1">
        {isLegalPage ? (
          <LegalPage route={currentPath as LegalRoute} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection />
            <ProductShowcase />
          </>
        )}
        <VipAndPillarsSection />
      </main>

      {/* Interactive Modals & Drawers */}
      <ProductDetailModal />
      <CartSheet />
      <WishlistSheet />
      <SettingsSheet />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#111317",
            color: "#FFFFFF",
            border: "1px solid rgba(255,255,255,0.12)",
          },
        }}
      />
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <StoreLayout />
    </StoreProvider>
  );
}

export default App;
