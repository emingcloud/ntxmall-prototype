import { createBrowserRouter } from "react-router";
import TabRouter from "./TabRouter";
import ProductDetailRoute from "./route/ProductDetailRoute";
import CheckoutRoute from "./route/CheckoutRoute";
import LoginRoute from "./route/LoginRoute";
import SettingRoute from "./route/SettingRoute";
import LoginPhoneNumberRoute from "./route/LoginPhoneNumberRoute";

const router = createBrowserRouter([
  TabRouter,
  ProductDetailRoute,
  CheckoutRoute,
  LoginRoute,
  SettingRoute,
  LoginPhoneNumberRoute,
]);
export default router;
