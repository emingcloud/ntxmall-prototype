import { create } from "zustand";
import type { AppSlice } from "./AppSlice";
import createAppSlice from "./AppSlice";
type Slice = AppSlice;
const useStore = create<Slice>((...a) => ({
  ...createAppSlice(...a),
}));
export default useStore;
