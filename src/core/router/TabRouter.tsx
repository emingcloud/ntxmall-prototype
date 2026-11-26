import { type RouteObject } from "react-router";
import BottomTab from "./component/BottomTab";

import React, { memo, useState } from "react";

import StorePage from "../../feature/store/component/StorePage";
import CartPage from "../../feature/cart/component/CartPage";
import ProfilePage from "../../feature/profile/component/ProfilePage";
import HomePage from "../../feature/home/component/HomePage";

interface Route {
  dest: string;
  Component: React.ComponentType;
}

const routes: Route[] = [
  { dest: "/", Component: memo(HomePage) },
  { dest: "/store", Component: memo(StorePage) },
  { dest: "/cart", Component: memo(CartPage) },
  { dest: "/profile", Component: memo(ProfilePage) },
];

const TabRouter: RouteObject = {
  Component: Layout,
  index: true,
};

function Layout() {
  const [activeRoute, setActiveRoute] = useState("/");
  const onClick = (dest: string) => {
    setActiveRoute(dest);
  };

  return (
    <>
      {routes.map(({ dest, Component }) => (
        <div
          key={dest}
          style={{
            display: activeRoute === dest ? "block" : "none",
          }}
        >
          <Component />
        </div>
      ))}

      <BottomTab onClick={onClick} />
    </>
  );
}

export default TabRouter;
