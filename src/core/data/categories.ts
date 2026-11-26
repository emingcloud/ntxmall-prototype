export interface Category {
  id: number;
  name: string;
  subCategories: Category[] | null;
}
const categories: Category[] = [
  {
    id: 1,
    name: "Speaker",
    subCategories: [
      { id: 101, name: "Portable Speaker", subCategories: null },
      { id: 102, name: "Bluetooth Speaker", subCategories: null },
      { id: 103, name: "Home Theater Speaker", subCategories: null },
      { id: 104, name: "Smart Speaker", subCategories: null },
      { id: 105, name: "Bookshelf Speaker", subCategories: null },
      { id: 106, name: "Outdoor Speaker", subCategories: null },
    ],
  },
  {
    id: 2,
    name: "Headphones",
    subCategories: [
      { id: 201, name: "Wireless Headphones", subCategories: null },
      { id: 202, name: "Wired Headphones", subCategories: null },
      { id: 203, name: "Noise Cancelling Headphones", subCategories: null },
      { id: 204, name: "Gaming Headphones", subCategories: null },
      { id: 205, name: "Over-Ear Headphones", subCategories: null },
      { id: 206, name: "In-Ear Headphones", subCategories: null },
    ],
  },
  {
    id: 3,
    name: "Mobile Phones",
    subCategories: [
      { id: 301, name: "Apple iPhone", subCategories: null },
      { id: 302, name: "Samsung Phones", subCategories: null },
      { id: 303, name: "Xiaomi Phones", subCategories: null },
      { id: 304, name: "Google Pixel", subCategories: null },
      { id: 305, name: "Gaming Phones", subCategories: null },
    ],
  },
  {
    id: 4,
    name: "Computers & Laptops",
    subCategories: [
      { id: 401, name: "Laptop", subCategories: null },
      { id: 402, name: "Desktop Computer", subCategories: null },
      { id: 403, name: "Gaming Laptop", subCategories: null },
      { id: 404, name: "MacBook", subCategories: null },
      {
        id: 405,
        name: "Computer Accessories",
        subCategories: [
          { id: 4051, name: "Keyboard", subCategories: null },
          { id: 4052, name: "Mouse", subCategories: null },
          { id: 4053, name: "Webcam", subCategories: null },
        ],
      },
    ],
  },
  {
    id: 5,
    name: "Televisions",
    subCategories: [
      { id: 501, name: "Smart TV", subCategories: null },
      { id: 502, name: "OLED TV", subCategories: null },
      { id: 503, name: "QLED TV", subCategories: null },
      { id: 504, name: "LED TV", subCategories: null },
      { id: 505, name: "4K TV", subCategories: null },
    ],
  },
  {
    id: 6,
    name: "Cameras",
    subCategories: [
      { id: 601, name: "DSLR Camera", subCategories: null },
      { id: 602, name: "Mirrorless Camera", subCategories: null },
      { id: 603, name: "Action Camera", subCategories: null },
      { id: 604, name: "Security Camera", subCategories: null },
      { id: 605, name: "Digital Camera", subCategories: null },
    ],
  },
  {
    id: 7,
    name: "Smart Watches",
    subCategories: [
      { id: 701, name: "Apple Watch", subCategories: null },
      { id: 702, name: "Samsung Galaxy Watch", subCategories: null },
      { id: 703, name: "Fitness Tracker", subCategories: null },
      { id: 704, name: "GPS Smart Watch", subCategories: null },
    ],
  },
  {
    id: 8,
    name: "Gaming",
    subCategories: [
      { id: 801, name: "PlayStation", subCategories: null },
      { id: 802, name: "Xbox", subCategories: null },
      { id: 803, name: "Nintendo Switch", subCategories: null },
      {
        id: 804,
        name: "Gaming Accessories",
        subCategories: [
          { id: 8041, name: "Gaming Controller", subCategories: null },
          { id: 8042, name: "Gaming Keyboard", subCategories: null },
          { id: 8043, name: "Gaming Mouse", subCategories: null },
          { id: 8044, name: "Gaming Headset", subCategories: null },
        ],
      },
    ],
  },
  {
    id: 9,
    name: "Home Appliances",
    subCategories: [
      { id: 901, name: "Refrigerator", subCategories: null },
      { id: 902, name: "Washing Machine", subCategories: null },
      { id: 903, name: "Air Conditioner", subCategories: null },
      { id: 904, name: "Microwave Oven", subCategories: null },
      { id: 905, name: "Vacuum Cleaner", subCategories: null },
      { id: 906, name: "Electric Fan", subCategories: null },
    ],
  },
  {
    id: 10,
    name: "Accessories",
    subCategories: [
      { id: 1001, name: "Chargers", subCategories: null },
      { id: 1002, name: "Power Banks", subCategories: null },
      { id: 1003, name: "USB Cables", subCategories: null },
      { id: 1004, name: "Phone Cases", subCategories: null },
      { id: 1005, name: "Screen Protectors", subCategories: null },
      { id: 1006, name: "Memory Cards", subCategories: null },
    ],
  },
];

export default categories;
