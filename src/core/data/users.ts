import type { Address } from "./addressList";

export interface User {
  id: number;
  name: string;
  phoneNumber?: string;
  profilePicture?: string;
  addressList?: Partial<Address>[];
  password?: string;
}

const users: User[] = [
  {
    id: 1,
    name: "Eming",
    profilePicture:
      "https://www.adorama.com/alc/wp-content/uploads/2018/11/landscape-photography-tips-yosemite-valley-feature.jpg",
    phoneNumber: "885317854",
    password: "1111",
  },
  { id: 2, name: "Sophia Williams", phoneNumber: "92906882", password: "1111" },
  { id: 3, name: "Daniel Brown" },
  { id: 4, name: "Emily Davis" },
  { id: 5, name: "Michael Wilson" },
  { id: 6, name: "Olivia Martinez" },
  { id: 7, name: "James Anderson" },
  { id: 8, name: "Isabella Taylor" },
  { id: 9, name: "William Thomas" },
  { id: 10, name: "Mia Garcia" },
  { id: 11, name: "Benjamin Lee" },
  { id: 12, name: "Charlotte White" },
  { id: 13, name: "Ethan Harris" },
  { id: 14, name: "Amelia Clark" },
  { id: 15, name: "Lucas Lewis" },
  { id: 16, name: "Harper Walker" },
];

export default users;
