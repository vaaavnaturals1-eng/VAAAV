import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { DeliveryMode } from "@/lib/commerce";

type CartMap = Record<number, number>;

type ShopState = {
  cart: CartMap;
  name: string;
  phone: string;
  address: string;
  landmark: string;
  km: string;
  mode: DeliveryMode;
  noticeSeen: boolean;
  basketOpen: boolean;
  add: (id: number, delta?: number) => void;
  setQty: (id: number, qty: number) => void;
  clearCart: () => void;
  setField: (field: "name" | "phone" | "address" | "landmark" | "km", value: string) => void;
  setMode: (mode: DeliveryMode) => void;
  setKm: (km: string) => void;
  setNoticeSeen: (seen: boolean) => void;
  setBasketOpen: (open: boolean) => void;
};

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: {},
      name: "",
      phone: "",
      address: "",
      landmark: "",
      km: "",
      mode: "HYD_PORTER",
      noticeSeen: false,
      basketOpen: false,
      add: (id, delta = 1) => {
        const cart = { ...get().cart };
        const next = (Number(cart[id]) || 0) + delta;
        if (next <= 0) delete cart[id];
        else cart[id] = Math.min(999, next);
        set({ cart });
      },
      setQty: (id, qty) => {
        const cart = { ...get().cart };
        const n = Math.floor(Number(qty));
        if (!Number.isFinite(n) || n <= 0) delete cart[id];
        else cart[id] = Math.min(999, n);
        set({ cart });
      },
      clearCart: () => set({ cart: {} }),
      setField: (field, value) => {
        if (field === "name") set({ name: value });
        else if (field === "phone") set({ phone: value });
        else if (field === "address") set({ address: value });
        else if (field === "landmark") set({ landmark: value });
        else set({ km: value });
      },
      setMode: (mode) => set({ mode }),
      setKm: (km) => set({ km }),
      setNoticeSeen: (noticeSeen) => set({ noticeSeen }),
      setBasketOpen: (basketOpen) => set({ basketOpen }),
    }),
    {
      name: "vaaav-naturals-shop",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        cart: s.cart,
        name: s.name,
        phone: s.phone,
        address: s.address,
        landmark: s.landmark,
        km: s.km,
        mode: s.mode,
        noticeSeen: s.noticeSeen,
      }),
    },
  ),
);

export function openBasket() {
  if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) {
    document.getElementById("basket")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  useShop.getState().setBasketOpen(true);
}
