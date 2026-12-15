import { configureStore } from "@reduxjs/toolkit";
import categorySlice from "./categorySlice";
import productCategorySlice from "./productCategorySlice";

export const store = configureStore({
    reducer: {
        Categories:categorySlice,
        ProductCategory:productCategorySlice,
    },
  })