import type { RouteObject } from "react-router";
import ProductDetailPage from "../../../feature/product_detail/component/ProductDetailPage";

const ProductDetailRoute: RouteObject = {
  path: "/product/:id",
  Component: ProductDetailPage,
};
export default ProductDetailRoute;
