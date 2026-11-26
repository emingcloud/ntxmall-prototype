import type { RouteObject } from "react-router";
import ProfilePage from "../../../feature/profile/component/ProfilePage";

const ProfileRoute: RouteObject = {
  path: "/profile",
  Component: ProfilePage,
};
export default ProfileRoute;
