import { createSelector } from "@reduxjs/toolkit";
import { AppRootState, ProductsPageState } from "../../../lib/types/screen";


export const RetrieveRestaurant=createSelector(
    (state: AppRootState)=>state.productPage,
    (productPage: ProductsPageState)=> productPage.restaurant
);

export const RetrieveChosenProduct=createSelector(
    (state: AppRootState)=>state.productPage,
    (productPage: ProductsPageState)=> productPage.chosenProduct
);

export const RetrieveProducts=createSelector(
    (state: AppRootState)=>state.productPage,
    (productPage: ProductsPageState)=> productPage.products
);