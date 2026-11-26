import collections from "../data/collections";
import products, { type Product } from "../data/products";
export interface Collection {
  id: number;
  name: string;
  description: string;
  products: Product[];
}
export default class CollectionRepo {
  static getCollections(): Collection[] {
    //@ts-ignore
    return collections.map((c) => ({
      id: c.id,
      name: c.name,
      description: c.description,
      products: c.productIDs.map((id) => products.find((p) => p.id === id)),
    }));
  }
}
