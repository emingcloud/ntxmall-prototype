import addressList from "../data/addressList";

export default class AddressRepo {
  static getAddressListByUserID(id?: number) {
    return addressList.filter((a) => a.userID === id);
  }
}
