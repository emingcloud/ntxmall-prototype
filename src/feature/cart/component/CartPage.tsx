import { useMemo } from "react";
import useStore from "../../../core/store";
import getTotalFromCarts from "../../../helper/getTotalFromCarts";
import { useNavigate } from "react-router";
import { ChevronRight } from "lucide-react";

export default function CartPage() {
  const carts = useStore((s) => s.carts);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const addToCart = useStore((s) => s.addToCart);
  const bottomTabHeight = useStore((s) => s.bottomTabHeight);
  const total = useMemo(() => getTotalFromCarts(carts), [carts]);
  const navigate = useNavigate();
  return (
    <>
      <div className="flex select-none p-4 flex-col h-dvh gap-4 scrollbar-none overflow-scroll">
        {carts.map((c) => {
          return (
            <div
              className="flex border-b-4 border-gray-200 pb-4 flex-col gap-2"
              key={c.store.id}
            >
              <div className="flex gap-2">
                <div>{c.store.name}</div>
                <ChevronRight />
              </div>

              <div className="flex flex-col gap-2">
                {c.items.map((i) => {
                  return (
                    <div className="flex gap-2 items-center" key={i.variant.id}>
                      <img
                        src={i.product.thumbnail}
                        className="w-16 rounded-lg aspect-square"
                        alt=""
                      />
                      <div className="flex flex-col flex-1">
                        <div>{i.product.name}</div>
                        <div>
                          {Object.values(i.variant.attributes).join("/")}
                        </div>
                        <div>${i.variant.price}</div>
                      </div>
                      <div className="flex gap-2 border border-gray-200 rounded-full px-2">
                        <div
                          onClick={() =>
                            i.qty === 1
                              ? removeFromCart(c.store, i.variant)
                              : addToCart(c.store, i.variant, -1, i.product)
                          }
                          className="hover:cursor-pointer"
                        >
                          -
                        </div>
                        <div>{i.qty}</div>
                        <div
                          onClick={() =>
                            addToCart(c.store, i.variant, 1, i.product)
                          }
                          className="hover:cursor-pointer"
                        >
                          +
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          paddingBottom: bottomTabHeight + 16,
        }}
        className="fixed bottom-0 w-full px-4 select-none"
      >
        <div className="flex items-center justify-end gap-2">
          <div>${total}</div>
          <div
            style={{
              opacity: carts.length > 0 ? 1 : 0.5,
            }}
            onClick={() => carts.length > 0 && navigate("/checkout")}
            className="px-8 hover:cursor-pointer py-2 bg-sky-400 rounded-full text-white"
          >
            Checkout
          </div>
        </div>
      </div>
    </>
  );
}
