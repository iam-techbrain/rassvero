export type CurrencyCode = "INR" | "USD" | "EUR";

export type ProductCategory =
  | "All"
  | "Olfactory Studio"
  | "Horology"
  | "Maroquinerie"
  | "Sartorial";

export interface ProductSpec {
  key: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  priceOffset: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  series: string;
  category: Exclude<ProductCategory, "All">;
  badge: string;
  badgeVariant: "dark" | "light";
  priceINR: number;
  wasPriceINR: number;
  discountBadge: string;
  shortDescription: string;
  story: string;
  images: {
    url: string;
    caption: string;
  }[];
  specs: ProductSpec[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  editionNumber: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface UserSettings {
  currency: CurrencyCode;
  memberName: string;
  memberEmail: string;
  memberTier: string;
  defaultAddress: {
    fullName: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  autoApplyVipCode: boolean;
  notifications: {
    dropAlerts: boolean;
    orderUpdates: boolean;
    conciergeSms: boolean;
  };
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: {
    product: Product;
    variant: ProductVariant;
    quantity: number;
  }[];
  subtotalINR: number;
  discountINR: number;
  totalINR: number;
  promoCode: string | null;
  paymentMethod: "UPI" | "Card" | "NetBanking" | "COD";
  shippingAddress: UserSettings["defaultAddress"];
}
