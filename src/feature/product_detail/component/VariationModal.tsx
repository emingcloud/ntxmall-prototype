import { useState } from "react";
import type { ProductModel, Variant } from "../../../core/data/products";
import isEqual from "../../../helper/isEqual";
import useStore from "../../../core/store";

export default function VariationModel({
  product,
  method,
  close,
}: {
  product: ProductModel | undefined;
  close: () => void;
  method: "ADD" | "BUY";
}) {
  const [variant, setVariant] = useState<Variant | undefined>(
    product?.variants?.[0],
  );
  const [count, setCount] = useState(1);
  const addToCart = useStore((s) => s.addToCart);
  return (
    <div
      onClick={close}
      className="bg-black/30 fixed z-10 flex justify-end flex-col h-dvh w-full"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white p-4 flex flex-col h-2/3"
      >
        <div className="flex items-center gap-2">
          <img
            src={product?.thumbnail}
            className="w-16 rounded-lg aspect-square"
            alt=""
          />
          <div className="flex flex-col gap-2">
            <div className="font-semibold text-lg">
              ${(variant?.price ?? 0) * count}
            </div>
            <div className="flex gap-2">
              <div
                onClick={() => setCount((prev) => Math.max(1, prev - 1))}
                className="px-2 rounded-full bg-gray-300 hover:cursor-pointer"
              >
                -
              </div>
              <div>{count}</div>
              <div
                onClick={() => setCount((prev) => prev + 1)}
                className="px-2 rounded-full bg-sky-400 hover:cursor-pointer"
              >
                +
              </div>
            </div>
            <div className="text-gray-400">stock: {variant?.stock}</div>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-4 py-4">
          {Object.entries(product?.variations ?? []).map((v) => {
            return (
              <div className="flex flex-col" key={v[0]}>
                <div className="font-semibold">{v[0]}</div>
                <div className="flex gap-2">
                  {v[1].map((value) => {
                    const exist = product?.variants?.find((a) =>
                      isEqual(a.attributes, {
                        ...variant?.attributes,
                        [v[0]]: value,
                      }),
                    );
                    return (
                      <div
                        onClick={() => {
                          setVariant(exist);
                        }}
                        style={{
                          backgroundColor:
                            variant?.attributes[v[0]] === value
                              ? "oklch(74.6% 0.16 232.661)"
                              : "#e5e7eb",
                          pointerEvents: exist ? "auto" : "none",
                          opacity: (exist?.stock ?? 0 > 0) ? 1 : 0.3,
                          display: exist ? "inline" : "none",
                        }}
                        className="bg-gray-200 p-2 rounded-lg hover:cursor-pointer"
                        key={value}
                      >
                        {value}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <div
          onClick={() => {
            if (!product?.store || !variant || !product.thumbnail) return;

            if (method === "ADD") {
              addToCart(product.store, variant, count, product);
              close();
            } else {
            }
          }}
          className="bg-sky-400 font-semibold text-white text-center p-2 rounded-full hover:cursor-pointer"
        >
          {method === "ADD" ? "Add To Cart" : "Buy Now"}
        </div>
      </div>
    </div>
  );
}
