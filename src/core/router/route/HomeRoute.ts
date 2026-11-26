import type { RouteObject } from "react-router";
import HomePage from "../../../feature/home/component/HomePage";

const HomeRoute: RouteObject = {
    Component: HomePage,
    index: true,
    path: '/'
}
export default HomeRoute