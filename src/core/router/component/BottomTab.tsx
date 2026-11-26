import { CircleUserRound, House, ShoppingCart, Store } from "lucide-react";
import { useEffect, useRef, type PropsWithChildren } from "react";
import useStore from "../../store";
import { useNavigate } from "react-router";
interface Props {
  onClick: (dest: string) => void;
}
export default function BottomTab({ onClick }: Props) {
  const navigate = useNavigate();
  const setBottomTabHeight = useStore((s) => s.setBottomTabHeight);
  const bottomTabRef = useRef<HTMLDivElement>(null);
  const profile = useStore((s) => s.profile);
  const iconSize = 24;
  useEffect(() => {
    if (bottomTabRef.current) {
      const observer = new ResizeObserver(() => {
        setBottomTabHeight(bottomTabRef.current?.offsetHeight ?? 0);
      });
      observer.observe(bottomTabRef.current);
      return () => observer.disconnect();
    }
  }, []);
  return (
    <div ref={bottomTabRef} className="pb-4 bottom-0 fixed px-4 w-full">
      <div className="flex bg-gray-100  w-full rounded-full ">
        <Button onClick={() => onClick("/")}>
          <House size={iconSize} strokeWidth={1} />
          <p>Home</p>
        </Button>
        <Button onClick={() => onClick("/store")}>
          <Store size={iconSize} strokeWidth={1} />
          <p>Store</p>
        </Button>
        <Button onClick={() => onClick("/cart")}>
          <ShoppingCart size={iconSize} strokeWidth={1} />
          <p>Cart</p>
        </Button>
        <Button
          onClick={() => (profile ? onClick("/profile") : navigate("/login"))}
        >
          <CircleUserRound size={iconSize} strokeWidth={1} />
          <p>Profile</p>
        </Button>
      </div>
    </div>
  );
}

function Button({
  children,
  onClick,
}: {
  onClick?: () => void;
} & PropsWithChildren) {
  return (
    <div
      className="
        flex-1 select-none p-4 flex justify-center transition-all
        hover:cursor-pointer duration-300 items-center flex-col
    "
      onClick={onClick}
    >
      {children}
    </div>
  );
}
