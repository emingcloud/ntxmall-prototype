import type { Variant } from "../core/data/products";

export default function getLowestVariant(variants: Variant[]) {
  return variants.reduce((prev, cur) =>
    prev ? (prev.price < cur.price ? prev : cur) : cur,
  );
}
