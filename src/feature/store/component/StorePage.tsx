import { useEffect, useState } from "react";
import type { Store } from "../../../core/data/stores";
import StoreRepo from "../../../core/repo/StoreRepo";

export default function StorePage() {
  const [stores, setStores] = useState<Partial<Store>[]>([]);
  useEffect(() => {
    const data = StoreRepo.getStores();
    setStores(data);
  }, []);

  return (
    <div className="flex select-none flex-col h-dvh overflow-hidden scrollbar-none">
      <div className="flex p-4 flex-col gap-4">
        {stores.map((s) => {
          return (
            <div className="flex flex-col gap-2" key={s.id}>
              <div className="flex items-center gap-2">
                <img
                  className="aspect-square w-10 border rounded-full border-gray-500"
                  src={s.profilePicture}
                  alt=""
                />
                <div className="font-semibold">{s.name}</div>
              </div>
              <img
                className="aspect-3/1 rounded-lg"
                src={s.coverPicture}
                alt=""
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
