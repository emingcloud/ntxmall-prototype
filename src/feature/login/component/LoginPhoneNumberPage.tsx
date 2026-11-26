import { useState } from "react";
import assets from "../../../assets";
import users from "../../../core/data/users";
import useStore from "../../../core/store";
import { useNavigate } from "react-router";
import addressList from "../../../core/data/addressList";

export default function LoginPhoneNumberPage() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const setProfile = useStore((s) => s.setProfile);
  const onLogin = () => {
    const user = users.find(
      (u) => u.phoneNumber === phone.trim() && u.password === password.trim(),
    );
    if (user) {
      setProfile({
        ...user,
        addressList: addressList.filter((a) => a.userID === user.id),
      });
      navigate("/", { replace: true });
    }
  };
  return (
    <div className="flex flex-col gap-4 p-4">
      <img src={assets.NTXMALL} className="w-2/3 self-center" alt="" />

      <input
        value={phone}
        onChange={(e) => setPhone(e.currentTarget.value)}
        className="bg-gray-200 rounded-full px-4 py-2"
        type="text"
        placeholder="phone number"
      />
      <input
        value={password}
        onChange={(e) => setPassword(e.currentTarget.value)}
        className="bg-gray-200 rounded-full px-4 py-2"
        type="password"
        placeholder="password"
      />
      <div
        onClick={onLogin}
        className="bg-sky-400 text-white text-center p-2 rounded-full"
      >
        Continue
      </div>
    </div>
  );
}
