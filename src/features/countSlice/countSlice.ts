import { createSlice } from "@reduxjs/toolkit";

const initialValue = {
  value: 0,
};

export const countSlice = createSlice({
  name: "count",
  initialState: initialValue,
  reducers: {
    increament: (state, action) => {
      const value = action.payload ?? 1;
      state.value += value;
    },

    decreament: (state, action) => {
      const value = action.payload ?? 1;
      state.value -= value;
    },

    resetValue: (state) => {
      state.value = 0;
    },
  },
});

export const {
  increament,
  decreament,
  resetValue,
} = countSlice.actions;

export default countSlice.reducer;