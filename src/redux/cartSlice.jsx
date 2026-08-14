import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    cartCount: 0,
  },

  reducers: {
    addCart: (state, action) => {
      state.cartCount += action.payload;
    },

    removeCart: (state, action) => {
      state.cartCount -= action.payload;
    },

    setCart: (state, action) => {
      state.cartCount = action.payload;
    },
  },
});

export const {
  addCart,
  removeCart,
  setCart,
} = cartSlice.actions;

export default cartSlice.reducer;