import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  items: [],
  totalPrice: 0,
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
addToCart(state, action) {
  // 1. guarantee we have an array
  if (!Array.isArray(state.items)) state.items = [];
  const { id, quantite = 1 } = action.payload;
  const existingItem = state.items.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantite += quantite;
  } else {
    state.items.push({ ...action.payload, quantite });
  }
  state.totalPrice = state.items.reduce(
    (sum, item) => sum + item.quantite * item.price,
    0
  );
},
    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => { return item.id !== action.payload.id }
      );
      state.totalPrice = state.items.reduce(
        (sum, item) => sum + item.quantite * item.price,
        0
      );
    },
    clearCart(state) {
      state.items = [];
      state.totalPrice = 0;
    },
  decrementFromCart(state, action) {
  const existingItem = state.items.find((item) => item.id === action.payload.id);
  if (existingItem) {
    if (existingItem.quantite > 1) {
      existingItem.quantite -= 1; // :coche_blanche: Décrémenter correctement
    } else {
      state.items = state.items.filter(item => item.id !== action.payload.id); // :coche_blanche: Supprimer si quantité = 0
    }
  }
  state.totalPrice = state.items.reduce((sum, item) => sum + item.quantite * item.price, 0);
},
IncrementFromCart(state, action) {
  const existingItem = state.items.find((item) => item.id === action.payload.id);
  if (existingItem) {
    existingItem.quantite += 1; // :coche_blanche: Incrémenter correctement
  }
  state.totalPrice = state.items.reduce((sum, item) => sum + item.quantite * item.price, 0);
},
  },
});
export const { addToCart, clearCart, removeFromCart, decrementFromCart, IncrementFromCart } = cartSlice.actions;
export default cartSlice.reducer;