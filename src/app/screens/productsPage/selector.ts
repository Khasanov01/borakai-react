import { createSelector } from "@reduxjs/toolkit";
import { AppRootState, ProductsPageState } from "../../../lib/types/screen";


export const RetrieveRestaurant=createSelector(
    (state: AppRootState)=>state.productsPage,
    (productsPage: ProductsPageState)=> productsPage.restaurant
);

export const RetrieveChosenProduct=createSelector(
    (state: AppRootState)=>state.productsPage,
    (productsPage: ProductsPageState)=> productsPage.chosenProduct
);

export const RetrieveProducts=createSelector(
    (state: AppRootState)=>state.productsPage,
    (productsPage: ProductsPageState)=> productsPage.products
);