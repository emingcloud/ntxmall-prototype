import type { RouteObject } from "react-router";
import LoginPage from "../../../feature/login/component/LoginPage";

const LoginRoute: RouteObject = {
  path: "/login",
  Component: LoginPage,
};
export default LoginRoute;
