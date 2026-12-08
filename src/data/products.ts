import { Product } from "@/types/store";

export const PRODUCTS: Product[] = [
  {
    id: "santal-blanc",
    slug: "solid-perfume-santal-blanc",
    name: "Solid Perfume • Santal Blanc",
    series: "Olfactory Studio • Series 01",
    category: "Olfactory Studio",
    badge: "Debut Feature",
    badgeVariant: "dark",
    priceINR: 2899,
    wasPriceINR: 4200,
    discountBadge: "LAUNCH INAUGURAL",
    shortDescription:
      "Alcohol-free botanical wax formulation housed in a precision-milled matte aluminum slide compact.",
    story:
      "Formulated in small batches with Australian Mysore-grade sandalwood, green cardamom pod, and warm skin-amber. Designed to travel effortlessly in a tailored pocket with zero spill risk and 12+ hours of close-to-skin projection.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900&auto=format&fit=crop&q=85",
        caption: "Matte Aluminum Slide Compact — Primary View",
      },
      {
        url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900&auto=format&fit=crop&q=85",
        caption: "Olfactory Studio Vessel & Monolith Packaging",
      },
      {
        url: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=900&auto=format&fit=crop&q=85",
        caption: "Botanical Wax Core & Refillable Tray",
      },
      {
        url: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&auto=format&fit=crop&q=85",
        caption: "Presentation Box & Serialized Certificate",
      },
    ],
    specs: [
      { key: "Notes", value: "Sandalwood, Cardamom & Amber" },
      { key: "Vessel", value: "Matte Aluminum Slide Compact" },
      { key: "Wear", value: "12+ Hours • Alcohol-Free Wax" },
      { key: "Net Wt", value: "12g / 0.42 oz Refillable Pan" },
    ],
    variants: [
      { id: "sb-12g", label: "12g Matte Silver Compact", priceOffset: 0, inStock: true },
      { id: "sb-duo", label: "Compact + 12g Refill Duo", priceOffset: 1400, inStock: true },
    ],
    rating: 4.9,
    reviewCount: 48,
    editionNumber: "DROP 001 / 01",
  },
  {
    id: "noir-vetiver",
    slug: "solid-perfume-noir-vetiver",
    name: "Solid Perfume • Noir Vetiver",
    series: "Olfactory Studio • Series 02",
    category: "Olfactory Studio",
    badge: "Signature Edition",
    badgeVariant: "light",
    priceINR: 2999,
    wasPriceINR: 4400,
    discountBadge: "LAUNCH INAUGURAL",
    shortDescription:
      "Smoked Haitian vetiver, Calabrian bergamot, and roasted tonka in a gunmetal titanium magnetic capsule.",
    story:
      "Crafted for effortless daily carry, the Noir Vetiver capsule closes with a smooth magnetic seal. Its concentrated beeswax and jojoba blend releases smoky woods gradually with body warmth.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=900&auto=format&fit=crop&q=85",
        caption: "Gunmetal Titanium Magnetic Capsule",
      },
      {
        url: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=900&auto=format&fit=crop&q=85",
        caption: "Smoked Vetiver & Bergamot Extraction",
      },
      {
        url: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=900&auto=format&fit=crop&q=85",
        caption: "Precision Matte Titanium Housing",
      },
      {
        url: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=900&auto=format&fit=crop&q=85",
        caption: "Travel Carry & Climate-Sealed Case",
      },
    ],
    specs: [
      { key: "Notes", value: "Smoked Vetiver, Bergamot & Tonka" },
      { key: "Vessel", value: "Titanium Magnetic Capsule" },
      { key: "Wear", value: "14+ Hours • Zero-Spill Travel" },
      { key: "Finish", value: "Bead-Blasted Obsidian Anodize" },
    ],
    variants: [
      { id: "nv-12g", label: "12g Titanium Capsule", priceOffset: 0, inStock: true },
      { id: "nv-engraved", label: "12g Monogrammed Capsule", priceOffset: 600, inStock: true },
    ],
    rating: 4.95,
    reviewCount: 64,
    editionNumber: "DROP 001 / 02",
  },
  {
    id: "rose-cuir",
    slug: "solid-perfume-rose-cuir",
    name: "Solid Perfume • Rose Cuir",
    series: "Olfactory Studio • Series 03",
    category: "Olfactory Studio",
    badge: "Exclusive Drop",
    badgeVariant: "dark",
    priceINR: 3199,
    wasPriceINR: 4600,
    discountBadge: "LAUNCH INAUGURAL",
    shortDescription:
      "Damascena rose petals layered over supple Tuscan leather in a brushed 316L stainless swivel compact.",
    story:
      "A study in contrast: crisp Turkish Damascena rose meets saddle-stitched leather accord and white suede musk. Housed in a weighted brushed stainless steel swivel vessel built for decades of refills.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=900&auto=format&fit=crop&q=85",
        caption: "Brushed Stainless Swivel Compact",
      },
      {
        url: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=900&auto=format&fit=crop&q=85",
        caption: "Damascena Rose & Tuscan Leather Accord",
      },
      {
        url: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=900&auto=format&fit=crop&q=85",
        caption: "Organic Jojoba & Shea Butter Matrix",
      },
      {
        url: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=900&auto=format&fit=crop&q=85",
        caption: "Signature Velvet Dust Sleeve",
      },
    ],
    specs: [
      { key: "Notes", value: "Damascena Rose & Tuscan Leather" },
      { key: "Vessel", value: "Brushed Stainless Swivel Compact" },
      { key: "Wear", value: "Organic Jojoba & Shea Base" },
      { key: "Weight", value: "68g Solid Brushed Steel Case" },
    ],
    variants: [
      { id: "rc-12g", label: "12g Brushed Steel", priceOffset: 0, inStock: true },
      { id: "rc-gift", label: "Collector Box + Leather Pouch", priceOffset: 1100, inStock: true },
    ],
    rating: 4.88,
    reviewCount: 39,
    editionNumber: "DROP 001 / 03",
  },
  {
    id: "chronographe-obsidian",
    slug: "chronographe-obsidian-40mm",
    name: "Chronographe Obsidian 40mm",
    series: "Horology Studio • Limited Series",
    category: "Horology",
    badge: "Numbered 01/50",
    badgeVariant: "light",
    priceINR: 8899,
    wasPriceINR: 13999,
    discountBadge: "36% OFF LAUNCH",
    shortDescription:
      "Swiss automatic calibre housed in 316L surgical steel with anti-reflective domed sapphire crystal.",
    story:
      "Limited to 50 numbered timepieces for the inaugural drop. Features a sunray obsidian dial, faceted rhodium indices, exhibition sapphire caseback, and quick-release Italian calfskin strap.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=85",
        caption: "40mm Obsidian Dial & Surgical Steel Bezel",
      },
      {
        url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&auto=format&fit=crop&q=85",
        caption: "Profile View — 10.4mm Slim Automatic Case",
      },
      {
        url: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=900&auto=format&fit=crop&q=85",
        caption: "Calibre Detail & Sapphire Caseback",
      },
      {
        url: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=900&auto=format&fit=crop&q=85",
        caption: "Wrist Proportion & Clasp Architecture",
      },
    ],
    specs: [
      { key: "Movement", value: "Swiss Automatic (42h Reserve)" },
      { key: "Build", value: "316L Surgical Steel • Sapphire Glass" },
      { key: "Depth", value: "5 ATM (50m Water Resistance)" },
      { key: "Diameter", value: "40mm Case • 20mm Lug Width" },
    ],
    variants: [
      { id: "co-steel", label: "40mm Brushed Steel / Black Dial", priceOffset: 0, inStock: true },
      { id: "co-bracelet", label: "40mm + Integrated Steel Bracelet", priceOffset: 2200, inStock: true },
    ],
    rating: 4.97,
    reviewCount: 29,
    editionNumber: "LIMITED 01/50",
  },
  {
    id: "verona-briefcase",
    slug: "verona-structured-briefcase",
    name: "Verona Structured Briefcase",
    series: "Maroquinerie • Leather Atelier",
    category: "Maroquinerie",
    badge: "Full-Grain Leather",
    badgeVariant: "dark",
    priceINR: 6999,
    wasPriceINR: 10500,
    discountBadge: "33% OFF LAUNCH",
    shortDescription:
      "Architectural Italian full-grain calfskin briefcase with brushed palladium hardware and padded 15\" chamber.",
    story:
      "Hand-cut in small runs from vegetable-tanned Tuscan calfskin that develops a rich patina over years of boardroom and cabin travel. Edge-painted by hand in four coats.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&auto=format&fit=crop&q=85",
        caption: "Verona Briefcase — Architectural Front",
      },
      {
        url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=85",
        caption: "Full-Grain Calfskin Grain & Stitching",
      },
      {
        url: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900&auto=format&fit=crop&q=85",
        caption: "Padded 15\" Laptop & Document Chamber",
      },
      {
        url: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=900&auto=format&fit=crop&q=85",
        caption: "Brushed Palladium Hardware & Strap",
      },
    ],
    specs: [
      { key: "Leather", value: "Italian Full-Grain Calfskin" },
      { key: "Locks", value: "Brushed Palladium Hardware" },
      { key: "Chamber", value: "Padded 15\" Laptop Chamber" },
      { key: "Dimensions", value: "40cm × 29cm × 9.5cm" },
    ],
    variants: [
      { id: "vb-obsidian", label: "Obsidian Black Calfskin", priceOffset: 0, inStock: true },
      { id: "vb-slate", label: "Graphite Slate Calfskin", priceOffset: 400, inStock: true },
    ],
    rating: 4.92,
    reviewCount: 34,
    editionNumber: "ATELIER 001 / 05",
  },
  {
    id: "milano-trench",
    slug: "milano-tailored-trench",
    name: "Milano Tailored Trench",
    series: "Sartorial • Couture Atelier",
    category: "Sartorial",
    badge: "Grade-A Wool",
    badgeVariant: "light",
    priceINR: 7499,
    wasPriceINR: 11999,
    discountBadge: "37% OFF LAUNCH",
    shortDescription:
      "Double-faced cashmere and virgin wool tailored trench with full-canvas chest and breathable cupro silk lining.",
    story:
      "Draped for clean architectural shoulders without excess bulk. Finished with genuine horn buttons, storm-tab collar, and interior passport pocket.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&auto=format&fit=crop&q=85",
        caption: "Milano Tailored Trench — Editorial Front",
      },
      {
        url: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&auto=format&fit=crop&q=85",
        caption: "Double-Faced Cashmere & Wool Drape",
      },
      {
        url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=85",
        caption: "Full-Canvas Lapel & Horn Button Detail",
      },
      {
        url: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=900&auto=format&fit=crop&q=85",
        caption: "100% Breathable Cupro Silk Lining",
      },
    ],
    specs: [
      { key: "Fabric", value: "Double-Faced Cashmere & Wool" },
      { key: "Build", value: "Full Canvas • Horn Buttons" },
      { key: "Lining", value: "100% Breathable Cupro Silk" },
      { key: "Fit", value: "Tailored Architectural Silhouette" },
    ],
    variants: [
      { id: "mt-48", label: "Size 48 (M) • Charcoal", priceOffset: 0, inStock: true },
      { id: "mt-50", label: "Size 50 (L) • Charcoal", priceOffset: 0, inStock: true },
      { id: "mt-52", label: "Size 52 (XL) • Obsidian", priceOffset: 0, inStock: true },
    ],
    rating: 4.94,
    reviewCount: 22,
    editionNumber: "COUTURE 001 / 06",
  },
];
