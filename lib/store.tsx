"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  INITIAL_RESTAURANTS,
  INITIAL_USER,
  INITIAL_VOUCHERS,
  LOCATIONS,
  RIDERS,
} from "./data";
import {
  Address,
  CartItem,
  DishAddon,
  DishVariant,
  MenuItem,
  Order,
  OrderStatus,
  PaymentMethod,
  Restaurant,
  UserProfile,
  Voucher,
} from "./types";

interface ToastMessage {
  id: number;
  text: string;
  tone?: "success" | "info" | "error";
}

interface AddToCartInput {
  restaurant: Restaurant;
  item: MenuItem;
  quantity?: number;
  selectedVariant?: DishVariant;
  selectedAddons?: DishAddon[];
  notes?: string;
}

interface PlaceOrderInput {
  mode: "DELIVERY" | "PICKUP";
  address: Address;
  paymentMethod: PaymentMethod;
  voucherCode?: string;
  tip: number;
  instructions?: string;
}

interface AppContextValue {
  hydrated: boolean;
  location: string;
  setLocation: (loc: string) => void;
  restaurants: Restaurant[];
  vouchers: Voucher[];
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartRestaurant: Restaurant | undefined;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (input: AddToCartInput) => void;
  updateCartQty: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  favorites: string[];
  toggleFavorite: (restaurantId: string) => void;
  addresses: Address[];
  addAddress: (addr: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  topUpWallet: (amount: number) => void;
  orders: Order[];
  placeOrder: (input: PlaceOrderInput) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  reorder: (order: Order) => void;
  toggleRestaurantOpen: (restaurantId: string) => void;
  addRestaurant: (rest: Omit<Restaurant, "id" | "slug" | "menu" | "rating" | "reviewCount">) => void;
  addMenuItem: (restaurantId: string, item: Omit<MenuItem, "id" | "restaurantId" | "rating">) => void;
  toggleVoucherActive: (id: string) => void;
  addVoucher: (v: Omit<Voucher, "id">) => void;
  toasts: ToastMessage[];
  notify: (text: string, tone?: ToastMessage["tone"]) => void;
}

const STORAGE_KEY = "annapurna_state_v1";

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(INITIAL_RESTAURANTS);
  const [vouchers, setVouchers] = useState<Voucher[]>(INITIAL_VOUCHERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(["rest-1", "rest-3"]);
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.location) setLocation(parsed.location);
        if (Array.isArray(parsed.restaurants) && parsed.restaurants.length > 0)
          setRestaurants(parsed.restaurants);
        if (Array.isArray(parsed.vouchers)) setVouchers(parsed.vouchers);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.favorites)) setFavorites(parsed.favorites);
        if (Array.isArray(parsed.addresses) && parsed.addresses.length > 0)
          setAddresses(parsed.addresses);
        if (parsed.user) setUser(parsed.user);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
      }
    } catch {
      // Ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          location,
          restaurants,
          vouchers,
          cart,
          favorites,
          addresses,
          user,
          orders,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, location, restaurants, vouchers, cart, favorites, addresses, user, orders]);

  const notify = (text: string, tone: ToastMessage["tone"] = "success") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
    [cart]
  );

  const cartRestaurant = useMemo(() => {
    if (cart.length === 0) return undefined;
    return restaurants.find((r) => r.id === cart[0].restaurantId);
  }, [cart, restaurants]);

  const addToCart = ({
    restaurant,
    item,
    quantity = 1,
    selectedVariant,
    selectedAddons = [],
    notes,
  }: AddToCartInput) => {
    const addonKey = selectedAddons
      .map((a) => a.id)
      .sort()
      .join(",");
    const variantKey = selectedVariant?.id ?? "base";
    const cartKey = `${restaurant.id}::${item.id}::${variantKey}::${addonKey}`;
    const unitPrice =
      item.price +
      (selectedVariant?.priceDelta ?? 0) +
      selectedAddons.reduce((s, a) => s + a.price, 0);

    setCart((prev) => {
      if (prev.length > 0 && prev[0].restaurantId !== restaurant.id) {
        notify(`Switched cart to ${restaurant.name}`, "info");
        return [
          {
            cartKey,
            restaurantId: restaurant.id,
            restaurantSlug: restaurant.slug,
            restaurantName: restaurant.name,
            item,
            quantity,
            selectedVariant,
            selectedAddons,
            notes,
            unitPrice,
          },
        ];
      }
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          restaurantId: restaurant.id,
          restaurantSlug: restaurant.slug,
          restaurantName: restaurant.name,
          item,
          quantity,
          selectedVariant,
          selectedAddons,
          notes,
          unitPrice,
        },
      ];
    });
    notify(`Added ${item.name} to bag`);
  };

  const updateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.cartKey === cartKey ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (cartKey: string) => {
    setCart((prev) => prev.filter((c) => c.cartKey !== cartKey));
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (restaurantId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(restaurantId);
      notify(exists ? "Removed from favorites" : "Saved to favorites", "info");
      return exists ? prev.filter((id) => id !== restaurantId) : [...prev, restaurantId];
    });
  };

  const addAddress = (addr: Omit<Address, "id">) => {
    const id = `addr-${Date.now()}`;
    setAddresses((prev) => {
      const next = addr.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      return [...next, { ...addr, id }];
    });
    notify("Address saved");
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    notify("Address removed", "info");
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    notify("Default address updated");
  };

  const updateUser = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const topUpWallet = (amount: number) => {
    if (amount <= 0) return;
    setUser((prev) => ({ ...prev, walletBalance: prev.walletBalance + amount }));
    notify(`Added ₹${amount} to Annapurna Wallet`);
  };

  const placeOrder = ({
    mode,
    address,
    paymentMethod,
    voucherCode,
    tip,
    instructions,
  }: PlaceOrderInput): Order | null => {
    if (cart.length === 0) return null;
    const rest = restaurants.find((r) => r.id === cart[0].restaurantId);
    const subtotal = cartSubtotal;
    const deliveryFee = mode === "PICKUP" ? 0 : rest?.deliveryFee ?? 29;
    let discount = 0;
    const appliedVoucher = voucherCode
      ? vouchers.find(
          (v) => v.active && v.code.toUpperCase() === voucherCode.toUpperCase() && subtotal >= v.minOrder
        )
      : undefined;
    if (appliedVoucher) {
      discount =
        appliedVoucher.discountType === "PERCENT"
          ? Math.min(
              Math.round((subtotal * appliedVoucher.discountValue) / 100),
              appliedVoucher.maxDiscount ?? 9999
            )
          : appliedVoucher.discountValue;
    }
    const tax = Math.round(Math.max(0, subtotal - discount) * 0.05);
    const total = Math.max(0, subtotal - discount + deliveryFee + tax + tip);

    if (paymentMethod === "WALLET") {
      if (user.walletBalance < total) {
        notify("Insufficient Annapurna Wallet balance", "error");
        return null;
      }
      setUser((prev) => ({ ...prev, walletBalance: prev.walletBalance - total }));
    }

    const rider = RIDERS[Math.floor(Math.random() * RIDERS.length)];
    const order: Order = {
      id: `ANP-${Math.floor(5000 + Math.random() * 4999)}`,
      createdAt: new Date().toISOString(),
      restaurantId: cart[0].restaurantId,
      restaurantSlug: cart[0].restaurantSlug,
      restaurantName: cart[0].restaurantName,
      restaurantArea: rest?.area ?? location.split(",")[0],
      items: [...cart],
      mode,
      address,
      paymentMethod,
      subtotal,
      deliveryFee,
      discount,
      voucherCode: appliedVoucher?.code,
      tip,
      tax,
      total,
      status: "PLACED",
      etaMinutes: rest ? rest.deliveryTimeMin + 5 : 30,
      riderName: rider.name,
      riderPhone: rider.phone,
      riderRating: rider.rating,
      instructions,
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setCartOpen(false);
    notify(`Order ${order.id} placed!`);
    return order;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              etaMinutes: status === "DELIVERED" ? 0 : Math.max(5, o.etaMinutes - 6),
            }
          : o
      )
    );
  };

  const reorder = (order: Order) => {
    setCart(order.items.map((item) => ({ ...item })));
    setCartOpen(true);
    notify(`Loaded items from ${order.restaurantName}`);
  };

  const toggleRestaurantOpen = (restaurantId: string) => {
    setRestaurants((prev) =>
      prev.map((r) => (r.id === restaurantId ? { ...r, isOpen: !r.isOpen } : r))
    );
  };

  const addRestaurant = (
    rest: Omit<Restaurant, "id" | "slug" | "menu" | "rating" | "reviewCount">
  ) => {
    const id = `rest-${Date.now()}`;
    const slug = rest.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    setRestaurants((prev) => [
      {
        ...rest,
        id,
        slug: `${slug}-${id.slice(-3)}`,
        rating: 4.5,
        reviewCount: 1,
        menu: [],
      },
      ...prev,
    ]);
    notify(`Added ${rest.name} to Annapurna`);
  };

  const addMenuItem = (
    restaurantId: string,
    item: Omit<MenuItem, "id" | "restaurantId" | "rating">
  ) => {
    setRestaurants((prev) =>
      prev.map((r) =>
        r.id === restaurantId
          ? {
              ...r,
              menu: [
                ...r.menu,
                {
                  ...item,
                  id: `m-${Date.now()}`,
                  restaurantId,
                  rating: 4.6,
                },
              ],
            }
          : r
      )
    );
    notify(`Added ${item.name} to menu`);
  };

  const toggleVoucherActive = (id: string) => {
    setVouchers((prev) => prev.map((v) => (v.id === id ? { ...v, active: !v.active } : v)));
  };

  const addVoucher = (v: Omit<Voucher, "id">) => {
    setVouchers((prev) => [{ ...v, id: `vou-${Date.now()}` }, ...prev]);
    notify(`Created coupon ${v.code}`);
  };

  return (
    <AppContext.Provider
      value={{
        hydrated,
        location,
        setLocation,
        restaurants,
        vouchers,
        cart,
        cartCount,
        cartSubtotal,
        cartRestaurant,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        favorites,
        toggleFavorite,
        addresses,
        addAddress,
        removeAddress,
        setDefaultAddress,
        user,
        updateUser,
        topUpWallet,
        orders,
        placeOrder,
        updateOrderStatus,
        reorder,
        toggleRestaurantOpen,
        addRestaurant,
        addMenuItem,
        toggleVoucherActive,
        addVoucher,
        toasts,
        notify,
      }}
    >
      {children}
      {/* Toast stack */}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-fade-in-up pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium shadow-lg border ${
              t.tone === "error"
                ? "bg-red-700 text-white border-red-800"
                : t.tone === "info"
                  ? "bg-[#1E1915] text-white border-[#3A312A]"
                  : "bg-[#1B4332] text-white border-[#143326]"
            }`}
          >
            {t.text}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
