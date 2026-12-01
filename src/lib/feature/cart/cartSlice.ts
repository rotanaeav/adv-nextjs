// action : addToCart, removeFromCart
// state : items[], totalAmount, totalQty
// reducer : cartSlice

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartInterface, ProductInterface } from "./cart-type";

//state type :
type CartItem = {
  totalAmount: number;
  totalQty: number;
  items: CartInterface[];
};
// 2. initialState:
const initialState: CartItem = {
  totalAmount: 0,
  totalQty: 0,
  items: [],
};

const updateTotals = (state: CartItem) => {
  state.totalQty = state.items.reduce((total, item) => total + item.qty, 0);
  state.totalAmount = state.items.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // actions
    addToCart: (state, action: PayloadAction<ProductInterface>) => {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.items.push({ ...newItem, qty: 1 });
      }
      updateTotals(state);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const removeItem = state.items.find((item) => item.id === action.payload);

      if (removeItem) {
        if (removeItem.qty > 1) {
          removeItem.qty -= 1;
        } else {
          state.items = state.items.filter((item) => item.id !== action.payload);
        }
        updateTotals(state);
      }
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
