import { useNavigate } from "react-router";
import useStore from "../../../core/store";

export default function SettingPage() {
  const navigate = useNavigate();
  const setProfile = useStore((s) => s.setProfile);
  return (
    <>
      <div className="fixed w-full bottom-0 pb-4 px-4">
        <div
          onClick={() => {
            setProfile();
            navigate("/", { replace: true });
          }}
          className="bg-gray-200 p-2 rounded-full text-center"
        >
          Logout
        </div>
      </div>
    </>
  );
}
