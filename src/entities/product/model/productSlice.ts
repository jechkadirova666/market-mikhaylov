import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from './types.ts';

interface ProductState {
  userProducts: Product[];
}

const initialState: ProductState = {
  userProducts: JSON.parse(localStorage.getItem('user_products') || '[]'),
};

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.userProducts.push(action.payload);
      localStorage.setItem('user_products', JSON.stringify(state.userProducts));
    },
    // ПУНКТ 6: Удаление
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.userProducts = state.userProducts.filter(p => p.id !== action.payload);
      localStorage.setItem('user_products', JSON.stringify(state.userProducts));
    },
    // ПУНКТ 7: Редактирование
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.userProducts.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.userProducts[index] = action.payload;
        localStorage.setItem('user_products', JSON.stringify(state.userProducts));
      }
    }
  },
});

export const { addProduct, deleteProduct, updateProduct } = productSlice.actions;
export default productSlice.reducer;