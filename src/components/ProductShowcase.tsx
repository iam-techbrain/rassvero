import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCategory } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const CATEGORIES: ProductCategory[] = [
  "All",
  "Olfactory Studio",
  "Horology",
  "Maroquinerie",
  "Sartorial",
];

export function ProductShowcase() {
  const [category, setCategory] = useState<ProductCategory>("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.series.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.specs.some((s) => s.value.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceINR - b.priceINR);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceINR - a.priceINR);
    }
    return list;
  }, [category, search, sortBy]);

  return (
    <section id="showcase" className="py-16 sm:py-20 bg-[#FBFBFC]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#555B68] mb-2">
            The Inaugural Fleet • Drop 001
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111317] mb-3">
            The Debut Showcase
          </h2>
          <p className="text-[#555B68] text-sm sm:text-base leading-relaxed">
            Crafted with timeless luxury aesthetics and refined detailing. Inspect
            multiple angles, select variants, and reserve directly into your bag.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-9 bg-white border border-[rgba(17,19,23,0.12)] rounded-2xl p-3.5 shadow-subtle">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap transition-all",
                  category === cat
                    ? "bg-[#111317] text-white shadow-sm"
                    : "bg-transparent text-[#555B68] hover:bg-[#F4F5F7] hover:text-[#111317]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E95A5]" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notes, calibres, leather..."
                className="pl-9 h-10 text-xs"
              />
            </div>

            <Select
              value={sortBy}
              onValueChange={(v) => setSortBy(v as "featured" | "price-asc" | "price-desc")}
            >
              <SelectTrigger className="sm:w-44 h-10 text-xs font-medium">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Curated Order</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[rgba(17,19,23,0.12)] rounded-[18px] p-12 text-center">
            <p className="font-serif text-xl text-[#111317] mb-2">
              No pieces match your filter
            </p>
            <p className="text-sm text-[#555B68] mb-5">
              Try clearing your search query or switching to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setSearch("");
              }}
              className="px-5 py-2.5 rounded-lg bg-[#111317] text-white text-xs font-semibold uppercase tracking-[0.1em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
