export interface Address {
  id: number;
  userID: number;
  address: string;
  name: string;
  phoneNumber: string;
  lat?: number;
  lng?: number;
}
const addressList: Address[] = [
  {
    id: 1,
    userID: 1,
    address:
      "Phum Trapeang Romjek Sangkat Chaom Chao 1 Khan Porsenchey Phnom Penh",
    name: "eming",
    phoneNumber: "885317854",
  },
];
export default addressList;
