import { createSelector } from "@reduxjs/toolkit";
import { AppRootState, OrdersPageState } from "../../../lib/types/screen";


export const RetrievePausedOrders=createSelector(
    (state: AppRootState)=>state.ordersPage,
    (ordersPage: OrdersPageState)=> ordersPage.pausedOrders
)

export const RetrieveProcessOrders=createSelector(
    (state: AppRootState)=>state.ordersPage,
    (ordersPage: OrdersPageState)=> ordersPage.processOrders
)

export const RetrieveFinishedOrders=createSelector(
    (state: AppRootState)=>state.ordersPage,
    (ordersPage: OrdersPageState)=> ordersPage.finishedOrders
)