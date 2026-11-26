import products, { type ProductModel } from "../data/products";
import reviews, { type ReviewModel } from "../data/reviews";
import stores from "../data/stores";
import users from "../data/users";

export default class ProductRepo {
  static getProducts() {
    return products;
  }
  static getProductByID(id: number): ProductModel {
    const product = products.find((p) => p.id === id);
    const productReviews = reviews
      .filter((r) => r.productID === id)
      .map<ReviewModel>((r) => ({
        ...r,
        user: users.find((u) => u.id === r.userID),
      }));
    return {
      ...product,
      store: stores.find((s) => s.id === product?.storeID),
      reviews: productReviews,
    };
  }
}
