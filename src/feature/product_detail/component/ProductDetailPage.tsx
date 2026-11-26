import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import ProductRepo from "../../../core/repo/ProductRepo";
import getLowestVariant from "../../../helper/getLowestVariant";
import type { ProductModel } from "../../../core/data/products";
import VariationModel from "./VariationModal";

export default function ProductDetailPage() {
  const params = useParams();
  const [modalVisible, setModalVisible] = useState<"ADD" | "BUY">();
  const [bottomTabHeight, setBottomTabHeight] = useState(0);
  const bottomTabRef = useRef<HTMLDivElement>(null);
  const [product, setProduct] = useState<ProductModel>();

  useEffect(() => {
    const data = ProductRepo.getProductByID(Number(params.id));
    setProduct(data);
    if (bottomTabRef.current) {
      const observer = new ResizeObserver(() => {
        setBottomTabHeight(bottomTabRef.current?.offsetHeight ?? 0);
      });
      observer.observe(bottomTabRef.current);
      return () => observer.disconnect();
    }
  }, []);
  return (
    <div
      style={{
        paddingBottom: bottomTabHeight,
      }}
      className="flex flex-col h-dvh overflow-scroll scrollbar-none"
    >
      {modalVisible && (
        <VariationModel
          method={modalVisible}
          close={() => setModalVisible(undefined)}
          product={product}
        />
      )}
      <img src={product?.thumbnail} className="aspect-square" alt="" />
      <div className="p-4">
        {product?.variants && (
          <h1 className="text-lg">
            ${getLowestVariant(product.variants).price}
          </h1>
        )}
        <p className="font-semibold">{product?.name}</p>
        <p className="text-sm text-gray-400">{product?.sold ?? 0} sold</p>
      </div>
      <div className="p-4 border-t-4 border-gray-200">
        <h1 className="font-bold">Specs</h1>
        {Object.entries(product?.specs ?? []).map((s) => {
          return (
            <div className="flex justify-between gap-4" key={s[0]}>
              <div className="text-gray-500">{s[0]}</div>
              <div>{s[1]}</div>
            </div>
          );
        })}
      </div>
      <div className="p-4 border-t-4 border-gray-200">
        <h1 className="font-bold">Reviews</h1>
        <div className="flex flex-col gap-2">
          {product?.reviews?.map((r) => {
            return (
              <div className="flex flex-col" key={r.id}>
                <div className="flex gap-2 items-center">
                  <img
                    className="aspect-square rounded-full w-12"
                    src={
                      r.user?.profilePicture ??
                      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWpXAH9Gq3U0sYZVx0cj_lQOpz9rUha4rMnbG-ws3sHy5AGdNFIHLvs7U&s=10"
                    }
                    alt=""
                  />
                  <h1>{r.user?.name}</h1>
                </div>
                <p>{r.description}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex gap-2 p-4 items-center">
        <img
          className="aspect-square border border-gray-400 rounded-full w-12"
          src={
            product?.store?.profilePicture ??
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWpXAH9Gq3U0sYZVx0cj_lQOpz9rUha4rMnbG-ws3sHy5AGdNFIHLvs7U&s=10"
          }
          alt=""
        />
        <div className="font-semibold">{product?.store?.name}</div>
      </div>
      <div
        ref={bottomTabRef}
        className="absolute w-full pb-4 px-4 bottom-0 flex"
      >
        <div className="flex w-full gap-2">
          <div
            onClick={() => setModalVisible("ADD")}
            className="flex-1 hover:cursor-pointer p-2 text-center font-semibold bg-black text-white rounded-full"
          >
            Add To Cart
          </div>
          <div
            onClick={() => setModalVisible("BUY")}
            className="flex-1 hover:cursor-pointer p-2 text-center font-semibold bg-sky-500 text-white rounded-full"
          >
            Buy Now
          </div>
        </div>
      </div>
    </div>
  );
}
