import type { Cart } from "../core/store/AppSlice";

export default function getTotalFromCarts(carts: Cart[]) {
  return carts
    .map((c) => c.items.map((i) => i.variant.price * i.qty))
    .flat()
    .reduce((prev, cur) => prev + cur, 0);
}
