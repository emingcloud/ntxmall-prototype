import { ChevronRight, CreditCard, MapPin, QrCode } from "lucide-react";
import useStore from "../../../core/store";
import { useMemo, useState } from "react";
import getTotalFromCarts from "../../../helper/getTotalFromCarts";
import AddressModal from "../../address_modal/component/AddressModal";

export default function CheckoutPage() {
  const profile = useStore((s) => s.profile);
  const address = profile?.addressList?.at(0);
  const carts = useStore((s) => s.carts);
  const shippingFee = 5;
  const [payment, setPayment] = useState<"CREDIT_CARD" | "QR_PAY">();
  const subtotal = useMemo(() => getTotalFromCarts(carts), [carts]);
  const total = subtotal + shippingFee;
  const [addressModal, setAddressModal] = useState(false);
  return (
    <>
      {addressModal && (
        <div className="fixed z-10 w-full">
          <AddressModal close={() => setAddressModal(false)} />
        </div>
      )}
      <div className="flex select-none flex-col h-dvh scrollbar-none overflow-scroll">
        <div className="p-4">
          <div className="flex flex-col">
            <div className="flex gap-2 mb-2">
              <MapPin />
              <div className="font-semibold text-lg">Shipping Address</div>
            </div>
            {address ? (
              <>
                <div>{address?.address}</div>
                <div className="flex gap-2">
                  <div className="font-semibold">{address?.name}</div>
                  <div className="text-gray-400">{address?.phoneNumber}</div>
                </div>
              </>
            ) : (
              <div
                onClick={() => setAddressModal(true)}
                className="flex justify-between items-center"
              >
                <div>Please set shipping address</div>
                <ChevronRight />
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <div className="font-semibold mt-4 text-lg">ORDER SUMMARY</div>

            <div className="flex justify-between">
              <div>Subtotal</div>
              <div>${subtotal}</div>
            </div>
            <div className="flex justify-between">
              <div>Shipping Fee</div>
              <div>${shippingFee}</div>
            </div>
          </div>

          <div className="mt-4 flex-col flex gap-2">
            <div className="font-semibold text-lg">Payment Method</div>
            <div className="flex flex-col gap-2">
              <div
                onClick={() => setPayment("CREDIT_CARD")}
                style={{
                  borderColor:
                    payment === "CREDIT_CARD"
                      ? "oklch(74.6% 0.16 232.661)"
                      : "#99a1af",
                }}
                className="flex border rounded-full p-2 border-gray-400 gap-2"
              >
                <CreditCard />
                <div>Credit Card</div>
              </div>
              <div
                onClick={() => setPayment("QR_PAY")}
                style={{
                  borderColor:
                    payment === "QR_PAY"
                      ? "oklch(74.6% 0.16 232.661)"
                      : "#99a1af",
                }}
                className="flex border rounded-full p-2 border-gray-400  gap-2"
              >
                <QrCode />
                <div>QR Pay</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed select-none bottom-0 w-full pb-4 px-4">
        <div className="flex items-center justify-between">
          <div>Total: ${total}</div>
          <div className="bg-sky-400 text-white text-center px-8 py-2 rounded-full">
            Pay
          </div>
        </div>
      </div>
    </>
  );
}
