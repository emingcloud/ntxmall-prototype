import type { RouteObject } from "react-router";
import CartPage from "../../../feature/cart/component/CartPage";

const CartRoute: RouteObject = {
  path: "/cart",
  Component: CartPage,
};
export default CartRoute;
