import { useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function ProductDetailModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    formatPrice,
    setCartOpen,
  } = useStore();

  const [activeImg, setActiveImg] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (selectedProduct) {
      setActiveImg(0);
      setSelectedVariantId(selectedProduct.variants[0]?.id ?? "");
      setQuantity(1);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const activeVariant =
    selectedProduct.variants.find((v) => v.id === selectedVariantId) ||
    selectedProduct.variants[0];

  const unitPriceINR = selectedProduct.priceINR + (activeVariant?.priceOffset ?? 0);
  const wishlisted = isWishlisted(selectedProduct.id);
  const totalImages = selectedProduct.images.length;

  const prevImage = () =>
    setActiveImg((prev) => (prev - 1 + totalImages) % totalImages);
  const nextImage = () => setActiveImg((prev) => (prev + 1) % totalImages);

  return (
    <Dialog
      open={Boolean(selectedProduct)}
      onOpenChange={(open) => {
        if (!open) setSelectedProduct(null);
      }}
    >
      <DialogContent className="p-0 overflow-y-auto md:overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Multi-Image Gallery */}
          <div className="md:col-span-6 bg-[#F4F5F7] p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[rgba(17,19,23,0.1)]">
            <div className="relative aspect-[4/3.6] rounded-2xl overflow-hidden bg-white border border-[rgba(17,19,23,0.08)]">
              <Badge
                variant={selectedProduct.badgeVariant === "dark" ? "default" : "outline"}
                className="absolute top-3.5 left-3.5 z-10"
              >
                {selectedProduct.editionNumber}
              </Badge>

              <img
                src={selectedProduct.images[activeImg].url}
                alt={selectedProduct.images[activeImg].caption}
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* Gallery Navigation Arrows */}
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous product image"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 border border-[rgba(17,19,23,0.12)] flex items-center justify-center text-[#111317] hover:bg-[#111317] hover:text-white transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next product image"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 border border-[rgba(17,19,23,0.12)] flex items-center justify-center text-[#111317] hover:bg-[#111317] hover:text-white transition-all"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="absolute bottom-3 left-3 right-3 bg-[#111317]/80 backdrop-blur-md text-white px-3.5 py-2 rounded-xl text-[11px] flex items-center justify-between">
                <span className="truncate">{selectedProduct.images[activeImg].caption}</span>
                <span className="font-mono shrink-0 ml-2 text-white/75">
                  {activeImg + 1}/{totalImages}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5 mt-3.5">
              {selectedProduct.images.map((img, idx) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  className={cn(
                    "aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all bg-white",
                    idx === activeImg
                      ? "border-[#111317] scale-[0.98] shadow-sm"
                      : "border-transparent opacity-65 hover:opacity-100"
                  )}
                >
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details, Variants & Actions */}
          <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between md:max-h-[88vh] md:overflow-y-auto">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#555B68] font-bold mb-1">
              {selectedProduct.series}
            </div>

            <DialogTitle className="font-serif text-2xl sm:text-3xl font-semibold text-[#111317] leading-tight mb-2 pr-8">
              {selectedProduct.name}
            </DialogTitle>

            <DialogDescription className="text-xs sm:text-sm text-[#555B68] mb-3">
              {selectedProduct.shortDescription}
            </DialogDescription>

            <div className="flex items-center gap-3 text-xs text-[#555B68] mb-4">
              <span className="inline-flex items-center gap-1 font-semibold text-[#111317]">
                <Star className="h-3.5 w-3.5 fill-[#111317]" />
                {selectedProduct.rating}
              </span>
              <span>•</span>
              <span>{selectedProduct.reviewCount} Verified Patrons</span>
              <span>•</span>
              <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> In Stock
              </span>
            </div>

            {/* Price Block */}
            <div className="flex items-baseline gap-3 bg-[#F4F5F7] rounded-xl px-4 py-3 mb-5 border border-[rgba(17,19,23,0.08)]">
              <span className="font-mono text-2xl font-bold text-[#111317]">
                {formatPrice(unitPriceINR)}
              </span>
              <span className="font-mono text-sm line-through text-[#8E95A5]">
                {formatPrice(selectedProduct.wasPriceINR + (activeVariant?.priceOffset ?? 0))}
              </span>
              <Badge variant="ice" className="ml-auto">
                {selectedProduct.discountBadge}
              </Badge>
            </div>

            {/* Variant Selector */}
            <div className="mb-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#555B68] mb-2">
                Select Edition / Size
              </div>
              <div className="grid grid-cols-1 gap-2">
                {selectedProduct.variants.map((variant) => {
                  const selected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={cn(
                        "flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all",
                        selected
                          ? "border-[#111317] bg-[#111317] text-white"
                          : "border-[rgba(17,19,23,0.14)] bg-white text-[#111317] hover:border-[#111317]"
                      )}
                    >
                      <span>{variant.label}</span>
                      <span className="font-mono">
                        {variant.priceOffset > 0
                          ? `+${formatPrice(variant.priceOffset)}`
                          : "Standard"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Bag + Wishlist */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <div className="flex items-center border border-[rgba(17,19,23,0.16)] rounded-lg bg-white h-11">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 h-full text-[#111317] hover:bg-[#F4F5F7] rounded-l-lg"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-9 text-center font-mono text-sm font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 h-full text-[#111317] hover:bg-[#F4F5F7] rounded-r-lg"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <Button
                className="flex-1 h-11 rounded-lg text-xs uppercase tracking-[0.1em]"
                onClick={() => {
                  addToCart(selectedProduct.id, activeVariant.id, quantity);
                  setSelectedProduct(null);
                  setCartOpen(true);
                }}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag • {formatPrice(unitPriceINR * quantity)}</span>
              </Button>

              <Button
                variant="outline"
                size="icon"
                className={cn(
                  "h-11 w-11 rounded-lg",
                  wishlisted && "border-red-200 text-red-500"
                )}
                onClick={() => toggleWishlist(selectedProduct.id)}
                title="Save to Wishlist"
              >
                <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} />
              </Button>
            </div>

            <Separator className="my-2" />

            {/* Specs & Story Tabs */}
            <Tabs defaultValue="specs" className="mt-2">
              <TabsList className="w-full grid grid-cols-2">
                <TabsTrigger value="specs">Product Specs</TabsTrigger>
                <TabsTrigger value="story">Atelier Story</TabsTrigger>
              </TabsList>

              <TabsContent value="specs" className="space-y-2">
                {selectedProduct.specs.map((spec) => (
                  <div
                    key={spec.key}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-[rgba(17,19,23,0.06)] last:border-none"
                  >
                    <span className="uppercase tracking-[0.08em] text-[#555B68] font-bold">
                      {spec.key}
                    </span>
                    <span className="font-medium text-[#111317] text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="story">
                <p className="text-xs sm:text-sm text-[#555B68] leading-relaxed">
                  {selectedProduct.story}
                </p>
              </TabsContent>
            </Tabs>

            <div className="mt-auto pt-4 flex items-center gap-2 text-[11px] text-[#555B68]">
              <ShieldCheck className="h-4 w-4 text-[#111317]" />
              <span>Serialized Authenticity Certificate & 7-Day Doorstep Returns</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
