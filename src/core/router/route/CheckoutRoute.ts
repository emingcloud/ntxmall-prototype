import type { RouteObject } from "react-router";
import CheckoutPage from "../../../feature/checkout/component/CheckoutPage";

const CheckoutRoute: RouteObject = {
  path: "/checkout",
  Component: CheckoutPage,
};
export default CheckoutRoute;
