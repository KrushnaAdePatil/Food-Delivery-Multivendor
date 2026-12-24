export type OrderStatus =
  | "PLACED"
  | "CONFIRMED"
  | "PREPARING"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentMethod = "UPI" | "CARD" | "COD" | "WALLET";

export interface DishVariant {
  id: string;
  label: string;
  priceDelta: number;
}

export interface DishAddon {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  isBestseller?: boolean;
  spicyLevel?: 0 | 1 | 2 | 3;
  rating: number;
  variants?: DishVariant[];
  addons?: DishAddon[];
}

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  cuisines: string[];
  shopType: "restaurant" | "bakery" | "grocery" | "cafe";
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  deliveryFee: number;
  minOrder: number;
  distanceKm: number;
  isOpen: boolean;
  isPureVeg: boolean;
  isFeatured?: boolean;
  offerText?: string;
  address: string;
  area: string;
  hours: string;
  menu: MenuItem[];
}

export interface CartItem {
  cartKey: string;
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  item: MenuItem;
  quantity: number;
  selectedVariant?: DishVariant;
  selectedAddons: DishAddon[];
  notes?: string;
  unitPrice: number;
}

export interface Address {
  id: string;
  label: string;
  recipient: string;
  line1: string;
  area: string;
  city: string;
  pincode: string;
  phone: string;
  isDefault?: boolean;
}

export interface Voucher {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: "PERCENT" | "FLAT";
  discountValue: number;
  maxDiscount?: number;
  minOrder: number;
  validUntil: string;
  active: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  restaurantArea: string;
  items: CartItem[];
  mode: "DELIVERY" | "PICKUP";
  address: Address;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  voucherCode?: string;
  tip: number;
  tax: number;
  total: number;
  status: OrderStatus;
  etaMinutes: number;
  riderName: string;
  riderPhone: string;
  riderRating: number;
  instructions?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  isSignedIn: boolean;
  memberTier: "Gold" | "Silver";
  walletBalance: number;
  referralCode: string;
}
