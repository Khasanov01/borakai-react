import { createSelector } from "reselect";
import { AppRootState, HomePageState } from "../../../lib/types/screen";


export const RetrievePopularDishes=createSelector(
    (state: AppRootState)=>state.homePage,
    (homePage: HomePageState)=> homePage.popularDishes
);

export const RetrieveNewDishes=createSelector(
    (state: AppRootState)=>state.homePage,
    (homePage: HomePageState)=> homePage.newDishes
);

export const RetrieveTopUsers=createSelector(
    (state: AppRootState)=>state.homePage,
    (homePage: HomePageState)=> homePage.topUsers
)