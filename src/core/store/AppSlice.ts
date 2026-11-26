import type { StateCreator } from "zustand";
import type { ProductModel, Variant } from "../data/products";
import type { Store } from "../data/stores";
import type { User } from "../data/users";
export interface Cart {
  items: {
    variant: Variant;
    qty: number;
    product: ProductModel;
  }[];
  store: Store;
}
interface Slice {
  bottomTabHeight: number;
  carts: Cart[];
  profile?: Partial<User>;
}
interface Action {
  setBottomTabHeight: (height: number) => void;
  addToCart: (
    store: Store,
    variant: Variant,
    qty: number,
    product: ProductModel,
  ) => void;
  removeFromCart: (store: Store, variant: Variant) => void;
  setProfile: (profile?: Partial<User>) => void;
}
export type AppSlice = Slice & Action;

const createAppSlice: StateCreator<AppSlice> = (set) => ({
  bottomTabHeight: 0,
  carts: [],
  setBottomTabHeight: (height) => set({ bottomTabHeight: height }),
  addToCart: (store, variant, qty, product) =>
    set((state) => {
      const temp = state.carts.find((c) => c.store.id === store.id);
      if (temp) {
        return {
          carts: state.carts.map((c) =>
            c.store.id === store.id
              ? {
                  ...c,
                  items: c.items.find((i) => i.variant.id === variant.id)
                    ? c.items.map((i) =>
                        i.variant.id === variant.id
                          ? { ...i, qty: Math.max(1, i.qty + qty) }
                          : i,
                      )
                    : [{ qty, variant, product }, ...c.items],
                }
              : c,
          ),
        };
      } else {
        return {
          carts: [
            { store, items: [{ qty, variant, product }] },
            ...state.carts,
          ],
        };
      }
    }),
  removeFromCart: (store, variant) =>
    set((state) => {
      const cart = state.carts.find((c) => c.store.id === store.id);
      const items =
        cart?.items.filter((i) => i.variant.id !== variant.id) ?? [];
      if (items.length > 0) {
        return {
          carts: state.carts.map((c) =>
            c.store.id === store.id ? { ...c, items } : c,
          ),
        };
      } else {
        return {
          carts: state.carts.filter((c) => c.store.id !== store.id),
        };
      }
    }),
  setProfile: (profile) => set({ profile }),
});
export default createAppSlice;
