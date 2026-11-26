import { Headset } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import CategoryRepo from "../../../core/repo/CategoryRepo";
import type { Category } from "../../../core/data/categories";
import type { Product } from "../../../core/data/products";
import ProductRepo from "../../../core/repo/ProductRepo";
import useStore from "../../../core/store";
import type { Collection } from "../../../core/repo/CollectionRepo";
import CollectionRepo from "../../../core/repo/CollectionRepo";
import getLowestVariant from "../../../helper/getLowestVariant";
import { useNavigate } from "react-router";
import assets from "../../../assets";

export default function HomePage() {
  const profile = useStore((s) => s.profile);
  const bottomTabHeight = useStore((s) => s.bottomTabHeight);
  const [headerHeight, setHeaderHeight] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => {
    const collectionData = CollectionRepo.getCollections();
    const data = CategoryRepo.getCategories();
    const productData = ProductRepo.getProducts();
    setCategories([
      {
        id: 0,
        name: "Explore",
        subCategories: null,
      },
      ...data,
    ]);
    setProducts(productData);
    setCollections(collectionData);
    if (headerRef.current) {
      const observer = new ResizeObserver(() => {
        setHeaderHeight(headerRef.current?.offsetHeight ?? 0);
      });
      observer.observe(headerRef.current);
      return () => {
        observer.disconnect();
      };
    }
  }, []);
  return (
    <div className="h-dvh select-none flex flex-col">
      {/* Fixed header */}
      <div
        ref={headerRef}
        className="fixed bg-linear-to-t from-sky-400 via-sky-300 to-sky-200 z-10 flex w-full flex-col gap-4 py-4"
      >
        <div className="flex gap-4 items-center px-4">
          <img src={assets.NTXMALL} className="w-12 aspect-square" alt="" />
          <div className="bg-gray-100 text-gray-400 rounded-full px-4 py-2 flex-1">
            Search products...
          </div>
          <Headset size={24} strokeWidth={1} />
        </div>

        {/* Horizontal categories */}
        <div className="flex gap-4 text-nowrap px-4 overflow-x-auto scrollbar-none">
          {categories.map((c) => (
            <div className="hover:cursor-pointer" key={c.id}>
              {c.name}
            </div>
          ))}
        </div>
      </div>

      {/* Scrollable products */}

      <div
        style={{
          paddingTop: headerHeight + 16,
          paddingBottom: bottomTabHeight + 16,
        }}
        className="overflow-scroll scrollbar-none"
      >
        <div className="flex px-4 gap-4 overflow-scroll scrollbar-none">
          {collections.map((c) => {
            return (
              <div
                className="w-2/3 sm:w-1/3 flex shrink-0 flex-col bg-gray-100 p-4 rounded-lg"
                key={c.id}
              >
                <h1 className="text-nowrap font-semibold">{c.name}</h1>
                <p className="text-nowrap mb-2 text-ellipsis overflow-hidden">
                  {c.description}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <img
                      className="rounded-lg"
                      src={c.products[0].thumbnail}
                      alt=""
                    />
                    <p className="absolute bottom-0 bg-white px-2 rounded-tr-lg">
                      ${getLowestVariant(c.products[0].variants).price}
                    </p>
                  </div>
                  <div className="relative">
                    <img
                      className="rounded-lg"
                      src={c.products[1].thumbnail}
                      alt=""
                    />
                    <p className="absolute bottom-0 bg-white px-2 rounded-tr-lg">
                      ${getLowestVariant(c.products[1].variants).price}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <h1 className="font-bold m-4">You may also like</h1>
        <div className="grid gap-2 px-2 grid-cols-2">
          {products.map((p) => (
            <div
              onClick={() => navigate(`/product/${p.id}`)}
              className="hover:cursor-pointer rounded-lg flex flex-col gap-2"
              key={p.id}
            >
              <img
                className="w-full rounded-lg aspect-square object-cover"
                src={p.thumbnail}
                alt={p.name}
              />
              <div className="flex flex-col">
                <p>{p.name}</p>
                <p>
                  $
                  {
                    p.variants.reduce((prev, cur) => {
                      return prev ? (prev.price < cur.price ? prev : cur) : cur;
                    }).price
                  }
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
