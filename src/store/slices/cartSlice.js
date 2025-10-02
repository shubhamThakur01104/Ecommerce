import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      
      // Use the specified quantity or default to 1
      const quantityToAdd = newItem.quantity || 1;
      
      if (!existingItem) {
        // Add new item to cart with specified quantity
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          title: newItem.title,
          price: newItem.price,
          quantity: quantityToAdd,
          totalPrice: newItem.price * quantityToAdd,
          images: newItem.images,
          inStock: newItem.inStock,
        });
      } else {
        // Increase quantity of existing item by the specified amount
        existingItem.quantity += quantityToAdd;
        existingItem.totalPrice = existingItem.price * existingItem.quantity;
      }
      
      // Update total quantity and price
      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
      state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0);
    },
    
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        if (existingItem.quantity === 1) {
          // Remove item completely if quantity is 1
          state.items = state.items.filter(item => item.id !== id);
        } else {
          // Decrease quantity
          existingItem.quantity--;
          existingItem.totalPrice = existingItem.price * existingItem.quantity;
        }
        
        // Update total quantity and price
        state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
        state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0);
      }
    },
    
    deleteFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.items = state.items.filter(item => item.id !== id);
        // Update total quantity and price
        state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
        state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
    
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem && quantity > 0) {
        existingItem.quantity = quantity;
        existingItem.totalPrice = existingItem.price * quantity;
        // Update total quantity and price
        state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
        state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0);
      } else if (existingItem && quantity <= 0) {
        // Remove item if quantity is 0 or less
        state.items = state.items.filter(item => item.id !== id);
        // Update total quantity and price
        state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
        state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0);
      }
    }
  },
});

export const { addToCart, removeFromCart, deleteFromCart, clearCart, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;