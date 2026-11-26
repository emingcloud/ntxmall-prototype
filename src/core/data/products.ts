import type { ReviewModel } from "./reviews";
import type { Store } from "./stores";

export interface Product {
  id: number;
  name: string;
  thumbnail?: string;
  variations: {
    [key: string]: string[];
  };
  variants: Variant[];
  storeID: number;
  sold?: number;
  specs?: {
    [key: string]: string;
  };
  reviews?: ReviewModel[];
  categoryID?: number;
}
export interface ProductModel extends Omit<Partial<Product>, "storeID"> {
  store?: Store;
}
export interface Variant {
  id: number;
  attributes: {
    [key: string]: string;
  };
  price: number;
  stock: number;
}

const products: Product[] = [
  // 1. Bluetooth Speaker
  {
    id: 1,
    name: "JBL Go 4",
    thumbnail:
      "https://www.kroger.com/product/images/large/front/0005003639928",
    variations: {
      color: ["Red", "Blue", "Black", "White"],
      condition: ["New", "Refurbished"],
    },
    sold: 200,
    storeID: 1,
    variants: [
      {
        id: 101,
        attributes: { color: "Red", condition: "New" },
        price: 29,
        stock: 10,
      },
      {
        id: 102,
        attributes: { color: "Blue", condition: "New" },
        price: 34,
        stock: 5,
      },
      {
        id: 103,
        attributes: { color: "Black", condition: "New" },
        price: 29,
        stock: 8,
      },
      {
        id: 104,
        attributes: { color: "White", condition: "New" },
        price: 29,
        stock: 0,
      },
      {
        id: 105,
        attributes: { color: "Red", condition: "Refurbished" },
        price: 25,
        stock: 3,
      },
      {
        id: 106,
        attributes: { color: "Blue", condition: "Refurbished" },
        price: 29,
        stock: 4,
      },
    ],
    specs: {
      brand: "JBL",
      type: "Portable Bluetooth Speaker",
      connectivity: "Bluetooth 5.3",
      batteryLife: "Up to 7 hours",
      waterproofRating: "IP67",
      weight: "190g",
      chargingPort: "USB-C",
      audioOutput: "4.2W",
      features: "Built-in Loop, Auracast",
    },
  },

  // 2. Bluetooth Speaker
  {
    id: 2,
    name: "JBL Flip 6",
    storeID: 1,
    sold: 20,
    thumbnail:
      "https://cdn11.bigcommerce.com/s-8ek7z3h3jn/images/stencil/1280x1280/products/9293/52492/jbl-flip-6-portable-bluetooth-speaker-blue-or-jblflip6blu__06366.1722438238.jpg?c=1?imbypass=on",
    variations: {
      color: ["Black", "Blue", "Red"],
      condition: ["New", "Refurbished"],
    },
    variants: [
      {
        id: 201,
        attributes: { color: "Black", condition: "New" },
        price: 99,
        stock: 15,
      },
      {
        id: 202,
        attributes: { color: "Blue", condition: "New" },
        price: 99,
        stock: 12,
      },
      {
        id: 203,
        attributes: { color: "Red", condition: "New" },
        price: 105,
        stock: 7,
      },
      {
        id: 204,
        attributes: { color: "Black", condition: "Refurbished" },
        price: 79,
        stock: 5,
      },
      {
        id: 205,
        attributes: { color: "Blue", condition: "Refurbished" },
        price: 79,
        stock: 0,
      },
    ],
    specs: {
      brand: "JBL",
      type: "Portable Bluetooth Speaker",
      connectivity: "Bluetooth 5.1",
      batteryLife: "Up to 12 hours",
      waterproofRating: "IP67",
      weight: "550g",
      chargingPort: "USB-C",
      audioOutput: "30W",
      features: "PartyBoost, Dual Passive Radiators",
    },
  },

  // 3. Headphones
  {
    id: 3,
    name: "Sony WH-1000XM5",
    thumbnail:
      "https://down-my.img.susercontent.com/file/my-11134207-820l4-mvlep1vw3u9ue7",
    variations: {
      color: ["Black", "Silver", "Midnight Blue"],
      condition: ["New", "Refurbished"],
      warranty: ["1 Year", "2 Years"],
    },
    storeID: 2,
    variants: [
      {
        id: 301,
        attributes: { color: "Black", condition: "New", warranty: "1 Year" },
        price: 299,
        stock: 10,
      },
      {
        id: 302,
        attributes: { color: "Black", condition: "New", warranty: "2 Years" },
        price: 329,
        stock: 5,
      },
      {
        id: 303,
        attributes: { color: "Silver", condition: "New", warranty: "1 Year" },
        price: 299,
        stock: 8,
      },
      {
        id: 304,
        attributes: { color: "Silver", condition: "New", warranty: "2 Years" },
        price: 329,
        stock: 3,
      },
      {
        id: 305,
        attributes: {
          color: "Midnight Blue",
          condition: "New",
          warranty: "1 Year",
        },
        price: 309,
        stock: 6,
      },
      {
        id: 306,
        attributes: {
          color: "Black",
          condition: "Refurbished",
          warranty: "1 Year",
        },
        price: 229,
        stock: 4,
      },
    ],
    specs: {
      brand: "Sony",
      type: "Wireless Over-Ear Headphones",
      connectivity: "Bluetooth 5.2",
      batteryLife: "Up to 30 hours",
      noiseCancellation: "Active Noise Cancellation",
      weight: "250g",
      chargingPort: "USB-C",
      microphone: "Built-in Microphones",
      features: "Multipoint, Touch Control, Speak-to-Chat",
    },
  },

  // 4. Wireless Earbuds
  {
    id: 4,
    name: "Apple AirPods Pro 2",
    storeID: 2,
    thumbnail:
      "https://tranya.com/cdn/shop/files/apple-airpods-pro-2-usb-c-open-box-1_1200x.png?v=1793374796",
    variations: {
      color: ["White"],
      condition: ["New", "Refurbished"],
      warranty: ["1 Year", "2 Years"],
    },
    variants: [
      {
        id: 401,
        attributes: { color: "White", condition: "New", warranty: "1 Year" },
        price: 249,
        stock: 20,
      },
      {
        id: 402,
        attributes: { color: "White", condition: "New", warranty: "2 Years" },
        price: 269,
        stock: 10,
      },
      {
        id: 403,
        attributes: {
          color: "White",
          condition: "Refurbished",
          warranty: "1 Year",
        },
        price: 189,
        stock: 5,
      },
    ],
    specs: {
      brand: "Apple",
      type: "Wireless In-Ear Earbuds",
      connectivity: "Bluetooth 5.3",
      batteryLife: "Up to 6 hours",
      noiseCancellation: "Active Noise Cancellation",
      chargingPort: "USB-C",
      waterResistance: "IP54",
      compatibility: "iOS, iPadOS, macOS",
      features: "Transparency Mode, Spatial Audio",
    },
  },

  // 5. Smartphone
  {
    id: 5,
    name: "iPhone 16",
    storeID: 2,
    thumbnail:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI61nDmXkitY-Y4gDVDqrNknTcIhC3lMdqK6U1-SMgkdkeQGUEAhCmAVo&s=10",
    variations: {
      color: ["Black", "White", "Pink", "Teal"],
      storage: ["128GB", "256GB", "512GB"],
    },
    variants: [
      {
        id: 501,
        attributes: { color: "Black", storage: "128GB" },
        price: 799,
        stock: 10,
      },
      {
        id: 502,
        attributes: { color: "Black", storage: "256GB" },
        price: 899,
        stock: 8,
      },
      {
        id: 503,
        attributes: { color: "Black", storage: "512GB" },
        price: 1099,
        stock: 4,
      },
      {
        id: 504,
        attributes: { color: "White", storage: "128GB" },
        price: 799,
        stock: 12,
      },
      {
        id: 505,
        attributes: { color: "White", storage: "256GB" },
        price: 899,
        stock: 6,
      },
      {
        id: 506,
        attributes: { color: "Pink", storage: "128GB" },
        price: 799,
        stock: 7,
      },
      {
        id: 507,
        attributes: { color: "Teal", storage: "128GB" },
        price: 799,
        stock: 0,
      },
    ],
    specs: {
      brand: "Apple",
      type: "Smartphone",
      display: "6.1-inch Super Retina XDR OLED",
      processor: "Apple A18",
      mainCamera: "48MP",
      frontCamera: "12MP",
      battery: "Up to 22 hours video playback",
      operatingSystem: "iOS",
      connectivity: "5G, Wi-Fi 7, Bluetooth 5.3",
      chargingPort: "USB-C",
      waterResistance: "IP68",
    },
  },

  // 6. Smartphone
  {
    id: 6,
    name: "Samsung Galaxy S25",
    storeID: 2,
    thumbnail: "https://m.media-amazon.com/images/I/61p3FwE31-L.jpg",
    variations: {
      color: ["Navy", "Silver Shadow", "Icy Blue"],
      storage: ["128GB", "256GB"],
      condition: ["New", "Used"],
    },
    variants: [
      {
        id: 601,
        attributes: { color: "Navy", storage: "128GB", condition: "New" },
        price: 799,
        stock: 10,
      },
      {
        id: 602,
        attributes: { color: "Navy", storage: "256GB", condition: "New" },
        price: 859,
        stock: 5,
      },
      {
        id: 603,
        attributes: {
          color: "Silver Shadow",
          storage: "128GB",
          condition: "New",
        },
        price: 799,
        stock: 8,
      },
      {
        id: 604,
        attributes: { color: "Icy Blue", storage: "128GB", condition: "New" },
        price: 799,
        stock: 6,
      },
      {
        id: 605,
        attributes: { color: "Navy", storage: "128GB", condition: "Used" },
        price: 649,
        stock: 3,
      },
    ],
    specs: {
      brand: "Samsung",
      type: "Smartphone",
      display: "6.2-inch Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Elite",
      mainCamera: "50MP",
      frontCamera: "12MP",
      battery: "4000mAh",
      operatingSystem: "Android",
      connectivity: "5G, Wi-Fi 7, Bluetooth 5.4",
      chargingPort: "USB-C",
      waterResistance: "IP68",
    },
  },

  // 7. Laptop
  {
    id: 7,
    name: "MacBook Air M4",
    storeID: 2,
    thumbnail:
      "https://oneonephone.com/wp-content/uploads/2025/10/MacBook-Air-15-M4-Midnight.jpg",
    variations: {
      color: ["Midnight", "Silver", "Sky Blue", "Starlight"],
      memory: ["16GB", "24GB"],
      storage: ["256GB", "512GB", "1TB"],
    },
    variants: [
      {
        id: 701,
        attributes: { color: "Midnight", memory: "16GB", storage: "256GB" },
        price: 999,
        stock: 10,
      },
      {
        id: 702,
        attributes: { color: "Midnight", memory: "16GB", storage: "512GB" },
        price: 1199,
        stock: 5,
      },
      {
        id: 703,
        attributes: { color: "Midnight", memory: "24GB", storage: "512GB" },
        price: 1399,
        stock: 3,
      },
      {
        id: 704,
        attributes: { color: "Silver", memory: "16GB", storage: "256GB" },
        price: 999,
        stock: 8,
      },
      {
        id: 705,
        attributes: { color: "Silver", memory: "24GB", storage: "512GB" },
        price: 1399,
        stock: 4,
      },
      {
        id: 706,
        attributes: { color: "Sky Blue", memory: "16GB", storage: "256GB" },
        price: 999,
        stock: 6,
      },
      {
        id: 707,
        attributes: { color: "Starlight", memory: "16GB", storage: "256GB" },
        price: 999,
        stock: 0,
      },
    ],
    specs: {
      brand: "Apple",
      type: "Laptop",
      display: "13.6-inch Liquid Retina",
      processor: "Apple M4",
      memory: "16GB Unified Memory",
      storage: "256GB SSD",
      batteryLife: "Up to 18 hours",
      operatingSystem: "macOS",
      weight: "1.24kg",
      connectivity: "Wi-Fi 6E, Bluetooth 5.3",
      chargingPort: "MagSafe 3",
    },
  },

  // 8. Shoes
  {
    id: 8,
    name: "Nike Air Force 1",
    storeID: 2,
    thumbnail:
      "https://static.nike.com/a/images/f_auto,cs_srgb/w_960,c_limit/ed116ce3-49c4-4c2c-91da-ec860d5ba9f0/official-air-force-1-size-guide-and-tips.png",
    variations: {
      color: ["White", "Black"],
      size: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    },
    variants: [
      {
        id: 801,
        attributes: { color: "White", size: "US 7" },
        price: 110,
        stock: 5,
      },
      {
        id: 802,
        attributes: { color: "White", size: "US 8" },
        price: 110,
        stock: 8,
      },
      {
        id: 803,
        attributes: { color: "White", size: "US 9" },
        price: 110,
        stock: 10,
      },
      {
        id: 804,
        attributes: { color: "White", size: "US 10" },
        price: 110,
        stock: 4,
      },
      {
        id: 805,
        attributes: { color: "Black", size: "US 8" },
        price: 115,
        stock: 6,
      },
      {
        id: 806,
        attributes: { color: "Black", size: "US 9" },
        price: 115,
        stock: 0,
      },
      {
        id: 807,
        attributes: { color: "Black", size: "US 10" },
        price: 115,
        stock: 3,
      },
    ],
    specs: {
      brand: "Nike",
      type: "Lifestyle Sneakers",
      material: "Leather and Synthetic Materials",
      sole: "Rubber",
      closure: "Lace-up",
      fit: "Regular Fit",
      style: "Low-Top",
      gender: "Unisex",
      origin: "Imported",
    },
  },
];

export default products;
