import { useNavigate } from "react-router";
import assets from "../../../assets";
import useStore from "../../../core/store";
import users from "../../../core/data/users";
import addressList from "../../../core/data/addressList";

export default function LoginPage() {
  const navigate = useNavigate();
  const setProfile = useStore((s) => s.setProfile);
  return (
    <>
      <div className="flex p-4 gap-4 flex-col">
        <img
          src={assets.NTXMALL}
          className="w-2/3 self-center max-w-md aspect-square"
          alt=""
        />
        <div className="font-semibold self-center">Register or Login</div>
        <div
          onClick={() => {
            const user = users.find((u) => u.id === 1);
            setProfile({
              ...user,
              addressList: addressList.filter((a) => a.userID === user?.id),
            });
            navigate("/", { replace: true });
          }}
          className="border bg-sky-400 text-white border-gray-300 text-center rounded-lg p-2"
        >
          Continue with Telegram
        </div>
        <div
          onClick={() => {
            navigate("/login/phone");
          }}
          className="border border-gray-300 text-center rounded-lg p-2"
        >
          Continue with Phone Number
        </div>
      </div>
    </>
  );
}
