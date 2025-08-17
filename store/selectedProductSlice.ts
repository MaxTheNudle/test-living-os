import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductType } from "@/types";

interface SelectedProductState {
  product: ProductType | null;
}

const initialState: SelectedProductState = {
  product: null,
};

const selectedProductSlice = createSlice({
  name: "selectedProduct",
  initialState,
  reducers: {
    setSelectedProduct(state, action: PayloadAction<ProductType>) {
      state.product = action.payload;
    },
    clearSelectedProduct(state) {
      state.product = null;
    },
  },
});

export const { setSelectedProduct, clearSelectedProduct } =
  selectedProductSlice.actions;
export default selectedProductSlice.reducer;
