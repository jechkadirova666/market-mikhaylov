import { configureStore } from '@reduxjs/toolkit';
import { productApi } from '../entities/product/api/productAPI.ts';
import authReducer from '../features/auth/model/authSlice.ts';
import productReducer from '../entities/product/model/productSlice.ts';

export const store = configureStore({
  reducer: {
    [productApi.reducerPath]: productApi.reducer,
    auth: authReducer,
    product: productReducer, // Добавили локальные продукты
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;