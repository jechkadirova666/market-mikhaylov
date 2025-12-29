import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product, ProductResponse } from '../model/types.ts'; 

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (builder) => ({
    getProducts: builder.query<ProductResponse, number>({
      query: (limit = 8) => `products?limit=${limit}`,
    }),
    // ДОБАВЛЯЕМ ЭТО: Запрос одного товара по ID
    getProductById: builder.query<Product, string>({
      query: (id) => `products/${id}`,
    }),
  }),
});

// Добавляем новый хук в экспорт
export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;