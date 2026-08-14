import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState: {
    wishlistCount: 0,
  },

  reducers: {
    addWishlist: (state) => {
      state.wishlistCount += 1;
    },

    removeWishlist: (state) => {
      state.wishlistCount -= 1;
    },

    setWishlist: (state, action) => {
      state.wishlistCount = action.payload;
    },
  },
});

export const {
  addWishlist,
  removeWishlist,
  setWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;