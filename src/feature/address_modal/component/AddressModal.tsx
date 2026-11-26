import { Check, MapPinned } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useStore from "../../../core/store";

interface Props {
  close: () => void;
}
interface Coor {
  lat: number;
  lng: number;
}
export default function AddressModal({ close }: Props) {
  const [address, setAddress] = useState("");
  const [bottomHeight, setBottomHeight] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const defaultCoor = { lat: 11.5564, lng: 104.9282 };
  const [isDefault, setIsDefault] = useState(false);
  const [coor, setCoor] = useState<Coor>();
  const addressRef = useRef<HTMLInputElement>(null);
  const setProfile = useStore((s) => s.setProfile);
  const profile = useStore((s) => s.profile);
  const onSave = () => {
    if (!coor && !address.trim()) {
      return addressRef.current?.focus();
    }
    if (!name.trim() || !phone.trim()) return;

    setProfile({
      ...profile,
      addressList: [
        {
          id: new Date().getMilliseconds(),
          name,
          phoneNumber: phone,
          lat: coor?.lat,
          lng: coor?.lng,
          address,
        },
      ],
    });
    close();
  };
  useEffect(() => {
    if (bottomRef.current) {
      const observer = new ResizeObserver(() => {
        setBottomHeight(bottomRef.current?.offsetHeight ?? 0);
      });
      observer.observe(bottomRef.current);
      return () => observer.disconnect();
    }
  }, []);
  return (
    <>
      <div
        ref={bottomRef}
        className="fixed flex flex-col gap-2 w-full bottom-0 pb-4 px-4"
      >
        <div className="flex justify-between items-center">
          <div>Save as default</div>
          <div
            onClick={() => setIsDefault((prev) => !prev)}
            style={{
              backgroundColor: isDefault ? "black" : "transparent",
            }}
            className="w-5 p-0.5 border flex items-center justify-center aspect-square rounded-full"
          >
            {isDefault && <Check className="h-full w-full" color="white" />}
          </div>
        </div>
        <div
          onClick={onSave}
          className="bg-sky-400 text-white p-2 rounded-full text-center"
        >
          Save
        </div>
      </div>
      <div
        onClick={close}
        className="bg-black/50  flex flex-col h-dvh justify-end"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="h-3/4 bg-white flex flex-col gap-2 overflow-scroll pt-2 scrollbar-none"
          style={{
            paddingBottom: bottomHeight + 16,
          }}
        >
          <div className="self-center text-lg">Add shipping address</div>
          <iframe
            src={`https://maps.google.com/maps?q=${coor?.lat ?? defaultCoor.lat},${coor?.lng ?? defaultCoor.lng}&z=15&output=embed`}
            width="100%"
            className="aspect-video"
            loading="lazy"
          ></iframe>
          <div
            onClick={() => {
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  setCoor({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                  });
                },
                (err) => {
                  alert(err.message);
                },
              );
            }}
            className="self-center select-none flex gap-2 place-items-center bg-black px-4 py-2 rounded-full"
          >
            <div className="text-white">current location</div>
            <MapPinned color="white" />
          </div>
          <div className="flex flex-col gap-2 px-4">
            <input
              ref={addressRef}
              value={address}
              onChange={(e) => setAddress(e.currentTarget.value)}
              className="bg-gray-200 px-4 py-2 rounded-full"
              type="text"
              placeholder={coor ? "Address (optional)" : "Address"}
            />
            <input
              value={name}
              onChange={(e) => setName(e.currentTarget.value)}
              className="bg-gray-200 px-4 py-2 rounded-full"
              type="text"
              placeholder="name"
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.currentTarget.value)}
              className="bg-gray-200 px-4 py-2 rounded-full"
              type="text"
              placeholder="phone number"
            />
          </div>
        </div>
      </div>
    </>
  );
}
