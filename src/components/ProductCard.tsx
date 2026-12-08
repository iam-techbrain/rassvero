import { useState } from "react";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, formatPrice, setSelectedProduct } =
    useStore();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group bg-white border border-[rgba(17,19,23,0.12)] rounded-[18px] overflow-hidden transition-all duration-300 flex flex-col relative hover:-translate-y-1.5 hover:shadow-cardHover hover:border-[#111317]">
      {/* Multi-Image Visual Frame */}
      <div
        className="relative aspect-[1/1.03] bg-[#F4F5F7] overflow-hidden cursor-pointer"
        onClick={() => setSelectedProduct(product)}
      >
        <Badge
          variant={product.badgeVariant === "dark" ? "default" : "outline"}
          className="absolute top-3.5 left-3.5 z-10 shadow-sm"
        >
          {product.badge}
        </Badge>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/95 border border-[rgba(17,19,23,0.12)] flex items-center justify-center transition-all duration-200 hover:scale-110",
            wishlisted ? "text-red-500 border-red-200" : "text-[#555B68] hover:text-red-500"
          )}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} />
        </button>

        <img
          src={product.images[activeImageIndex].url}
          alt={product.images[activeImageIndex].caption}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Multi-image switcher strip on card */}
        <div
          className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2 bg-white/90 backdrop-blur-md rounded-full px-3 py-1.5 border border-[rgba(17,19,23,0.08)]"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.08em] text-[#555B68]">
            {activeImageIndex + 1} / {product.images.length} Views
          </span>
          <div className="flex items-center gap-1.5">
            {product.images.map((img, idx) => (
              <button
                key={img.url}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`Preview image ${idx + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  idx === activeImageIndex
                    ? "w-5 bg-[#111317]"
                    : "w-2 bg-[#111317]/25 hover:bg-[#111317]/60"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="text-[11px] uppercase tracking-[0.14em] text-[#555B68] font-bold mb-1.5">
          {product.series}
        </div>

        <h3
          onClick={() => setSelectedProduct(product)}
          className="font-serif text-[21px] text-[#111317] font-semibold leading-snug mb-2 cursor-pointer hover:underline underline-offset-4"
        >
          {product.name}
        </h3>

        {/* Mercedes-Style Single-Line Engineering Specs */}
        <div className="flex flex-col gap-1.5 py-2.5 border-y border-[rgba(17,19,23,0.12)] my-2.5">
          {product.specs.slice(0, 3).map((spec) => (
            <div key={spec.key} className="flex items-center gap-2 text-[12.5px] overflow-hidden">
              <span className="text-[#555B68] uppercase tracking-[0.08em] text-[11px] font-bold shrink-0">
                {spec.key}:
              </span>
              <span className="font-medium text-[#111317] truncate">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Pricing Row */}
        <div className="flex items-baseline flex-wrap gap-2 mt-auto pt-2 mb-4">
          <span className="font-mono text-[22px] font-bold text-[#111317]">
            {formatPrice(product.priceINR)}
          </span>
          <span className="font-mono text-sm line-through text-[#8E95A5]">
            {formatPrice(product.wasPriceINR)}
          </span>
          <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.08em] bg-[#F0F4F8] text-[#2B303A] px-2 py-0.5 rounded">
            {product.discountBadge}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <Button
            onClick={() => addToCart(product.id, product.variants[0].id, 1)}
            className="w-full rounded-lg text-xs uppercase tracking-[0.1em]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Add to Bag</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setSelectedProduct(product)}
            title="Inspect Details & Multiple Images"
            className="rounded-lg h-10 w-10"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
