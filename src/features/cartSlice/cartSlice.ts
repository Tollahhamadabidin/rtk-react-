import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductType } from "@/services/product";

export type CartItem = ProductType & {
  quantity: number;
};

type CartState = {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
};

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ProductType>) => {
      const existing = state.items.find((item) => item.id === action.payload.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.totalQuantity += 1;
      state.totalPrice = parseFloat(
        (state.totalPrice + action.payload.price).toFixed(2)
      );
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      const existing = state.items.find((item) => item.id === action.payload);

      if (!existing) return;

      state.totalQuantity -= existing.quantity;
      state.totalPrice = parseFloat(
        (state.totalPrice - existing.price * existing.quantity).toFixed(2)
      );
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    decrementFromCart: (state, action: PayloadAction<number>) => {
      const existing = state.items.find((item) => item.id === action.payload);

      if (!existing) return;

      if (existing.quantity === 1) {
        state.items = state.items.filter((item) => item.id !== action.payload);
      } else {
        existing.quantity -= 1;
      }

      state.totalQuantity -= 1;
      state.totalPrice = parseFloat(
        (state.totalPrice - existing.price).toFixed(2)
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, removeFromCart, decrementFromCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
