interface Collection {
  id: number;
  name: string;
  description: string;
  productIDs: number[];
}

const collections: Collection[] = [
  {
    id: 1,
    name: "Trending Now",
    description: "Popular gadgets worth checking out",
    productIDs: [1, 3, 5, 6],
  },
  {
    id: 2,
    name: "Wireless Freedom",
    description: "Enjoy a wireless lifestyle",
    productIDs: [1, 2, 3, 4],
  },
  {
    id: 3,
    name: "Premium Picks",
    description: "Premium products worth the investment",
    productIDs: [3, 4, 5, 7],
  },
  {
    id: 4,
    name: "Work From Anywhere",
    description: "Everything you need to stay productive",
    productIDs: [3, 4, 5, 7],
  },
  {
    id: 5,
    name: "Apple Ecosystem",
    description: "Discover your favorite Apple devices",
    productIDs: [4, 5, 7],
  },
  {
    id: 6,
    name: "Sound Experience",
    description: "Discover your next audio companion",
    productIDs: [1, 2, 3, 4],
  },
  {
    id: 7,
    name: "Travel Essentials",
    description: "Take your favorite tech wherever you go",
    productIDs: [1, 2, 4, 5],
  },
  {
    id: 8,
    name: "Everyday Essentials",
    description: "Products for your everyday life",
    productIDs: [1, 4, 5, 8],
  },
  {
    id: 9,
    name: "Tech Upgrade",
    description: "Upgrade your everyday technology",
    productIDs: [3, 5, 6, 7],
  },
  {
    id: 10,
    name: "Style & Lifestyle",
    description: "Technology and style for everyday life",
    productIDs: [1, 5, 8],
  },
];

export default collections;
