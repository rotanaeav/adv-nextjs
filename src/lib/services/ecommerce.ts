import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Product {
  id: number;
  title: string;
  description?: string;
  price?: number;
  category?: string;
  thumbnail?: string;
  images?: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface GetAllProductsParams {
  limit?: number;
  skip?: number;
}

export const ecommerceApi = createApi({
  reducerPath: "ecommerceApi",
  baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API }),
  endpoints: (builder) => ({
    // get all products
    getAllProducts: builder.query<ProductsResponse, GetAllProductsParams | void>({
      query: (params) =>
        params
          ? {
              url: `/products`,
              params,
            }
          : `/products`,
    }),
    // get single product by id
    getSingleProductById: builder.query<Product, number | string>({
      query: (id) => ({
        url: `/products/${id}`,
      }),
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetSingleProductByIdQuery,
} = ecommerceApi;
