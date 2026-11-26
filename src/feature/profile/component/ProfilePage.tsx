import {
  CircleCheck,
  Headset,
  Hourglass,
  Package,
  Settings,
  Truck,
} from "lucide-react";
import useStore from "../../../core/store";
import { useNavigate } from "react-router";
import assets from "../../../assets";

export default function ProfilePage() {
  const profile = useStore((s) => s.profile);
  const bottomTabHeight = useStore((s) => s.bottomTabHeight);
  const navigate = useNavigate();
  return (
    <>
      <div
        style={{
          paddingBottom: bottomTabHeight + 16,
        }}
        className="flex flex-col overflow-hidden select-none scrollbar-none h-dvh"
      >
        <div className="flex p-4 gap-2 items-center bg-linear-to-t from-sky-400 via-sky-300 to-sky-200">
          <div className="flex flex-1 items-center gap-4">
            <img
              src={profile?.profilePicture ?? assets.default}
              className="w-12 aspect-square rounded-full"
              alt=""
            />
            <div>{profile?.name}</div>
          </div>

          <Headset />
          <Settings onClick={() => navigate("/setting")} />
        </div>
        <div className="p-4">
          <div className="flex flex-col gap-2">
            <div className="font-semibold">Orders</div>
            <div className="flex">
              <div className="flex flex-1 flex-col items-center">
                <Hourglass />
                <div className="text-center ">Pending</div>
              </div>
              <div className="flex flex-1 flex-col items-center">
                <Package />
                <div className=" text-center ">Processing</div>
              </div>
              <div className="flex flex-1 flex-col items-center">
                <Truck />
                <div className=" text-center ">Shipping</div>
              </div>
              <div className="flex flex-1 flex-col items-center">
                <CircleCheck />
                <div className="text-center ">Complete</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
