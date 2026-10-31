import { createSlice } from "@reduxjs/toolkit";
import { HomePageState } from "../../../lib/types/screen";



const initial_state: HomePageState ={
    popularDishes: [],
    newDishes: [],
    topUsers: [],
};

const HomePageSlice= createSlice({
    name: "homePage",
    initialState: initial_state,
    reducers: {
        setPopularDishes: (state, action)=>{
           state.popularDishes=action.payload;
        },
        setNewDishes: (state, action)=>{
           state.newDishes=action.payload;
        },
        setTopUsers: (state, action)=>{
           state.topUsers=action.payload;
        }
    },
});

/* ACTIONS */

export const {setPopularDishes, setNewDishes, setTopUsers}=HomePageSlice.actions;

export default HomePageSlice.reducer;