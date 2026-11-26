import type { User } from "./users";

export interface Review {
  id: number;
  productID: number;
  userID: number;
  variationID: number;
  description: string;
}
export interface ReviewModel extends Omit<Review, "userID"> {
  user?: User;
}
const reviews: Review[] = [
  // JBL Go 4
  {
    id: 1,
    productID: 1,
    userID: 1,
    variationID: 101,
    description:
      "Amazing little speaker! The sound is surprisingly loud and clear for its size. Battery life is great too.",
  },
  {
    id: 2,
    productID: 1,
    userID: 2,
    variationID: 102,
    description:
      "Very portable and lightweight. I take it everywhere. The bass could be better, but overall excellent.",
  },

  // JBL Flip 6
  {
    id: 3,
    productID: 2,
    userID: 3,
    variationID: 201,
    description:
      "Excellent sound quality with powerful bass. Perfect for outdoor gatherings and small parties.",
  },
  {
    id: 4,
    productID: 2,
    userID: 4,
    variationID: 202,
    description:
      "Great speaker with impressive volume. The battery lasts a long time. Definitely worth the money.",
  },

  // Sony WH-1000XM5
  {
    id: 5,
    productID: 3,
    userID: 5,
    variationID: 301,
    description:
      "The noise cancellation is incredible. Very comfortable for long flights and working in noisy environments.",
  },
  {
    id: 6,
    productID: 3,
    userID: 6,
    variationID: 306,
    description:
      "Bought the refurbished version and it looks almost brand new. Sound quality is excellent. Great value!",
  },

  // Apple AirPods Pro 2
  {
    id: 7,
    productID: 4,
    userID: 7,
    variationID: 401,
    description:
      "Seamless connection with my iPhone. Noise cancellation works really well and transparency mode sounds natural.",
  },
  {
    id: 8,
    productID: 4,
    userID: 8,
    variationID: 403,
    description:
      "Good value for a refurbished pair. Everything works perfectly, although the charging case has a few minor scratches.",
  },

  // iPhone 16
  {
    id: 9,
    productID: 5,
    userID: 9,
    variationID: 501,
    description:
      "Beautiful display, smooth performance and excellent camera quality. A great upgrade from my older iPhone.",
  },
  {
    id: 10,
    productID: 5,
    userID: 10,
    variationID: 505,
    description:
      "256GB is perfect for storing photos and videos. The phone feels premium and runs smoothly.",
  },

  // Samsung Galaxy S25
  {
    id: 11,
    productID: 6,
    userID: 11,
    variationID: 601,
    description:
      "Fast performance, gorgeous display and excellent cameras. The compact size makes it comfortable to use.",
  },
  {
    id: 12,
    productID: 6,
    userID: 12,
    variationID: 605,
    description:
      "Bought the used version and it works perfectly. Saved quite a bit of money. Battery condition is still good.",
  },

  // MacBook Air M4
  {
    id: 13,
    productID: 7,
    userID: 13,
    variationID: 701,
    description:
      "Super fast and completely silent. Perfect for programming, studying and everyday work. Battery life is fantastic.",
  },
  {
    id: 14,
    productID: 7,
    userID: 14,
    variationID: 704,
    description:
      "The display is beautiful and the build quality is excellent. Lightweight enough to carry around every day.",
  },

  // Nike Air Force 1
  {
    id: 15,
    productID: 8,
    userID: 15,
    variationID: 802,
    description:
      "Classic design that goes with almost everything. Very comfortable once broken in. Love the white color!",
  },
  {
    id: 16,
    productID: 8,
    userID: 16,
    variationID: 805,
    description:
      "Great quality and stylish design. The shoes feel a little stiff initially but become more comfortable after wearing them.",
  },
];

export default reviews;
