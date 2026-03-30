import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Product } from '../../types';

interface CartState {
  items: CartItem[];
  discount: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  note: string;
}

const initialState: CartState = {
  items: [],
  discount: 0,
  customerInfo: {
    name: '',
    email: '',
    phone: '',
  },
  note: '',
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        item => item.product.id === action.payload.id
      );
      
      if (existingItem) {
        if (existingItem.quantity < existingItem.product.stock) {
          existingItem.quantity += 1;
          existingItem.subtotal = existingItem.quantity * existingItem.product.price;
        } else {
          throw new Error('Insufficient stock');
        }
      } else {
        state.items.push({
          product: action.payload,
          quantity: 1,
          subtotal: action.payload.price,
        });
      }
    },
    
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.product.id !== action.payload);
    },
    
    updateQuantity: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
      const item = state.items.find(item => item.product.id === action.payload.productId);
      if (item) {
        const newQuantity = Math.max(1, Math.min(action.payload.quantity, item.product.stock));
        item.quantity = newQuantity;
        item.subtotal = newQuantity * item.product.price;
      }
    },
    
    setDiscount: (state, action: PayloadAction<number>) => {
      state.discount = action.payload;
    },
    
    setCustomerInfo: (state, action: PayloadAction<{ name: string; email: string; phone: string }>) => {
      state.customerInfo = action.payload;
    },
    
    setNote: (state, action: PayloadAction<string>) => {
      state.note = action.payload;
    },
    
    clearCart: (state) => {
      state.items = [];
      state.discount = 0;
      state.customerInfo = { name: '', email: '', phone: '' };
      state.note = '';
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  setDiscount,
  setCustomerInfo,
  setNote,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;