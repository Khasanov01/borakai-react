import { useEffect } from "react";
import ActiveUsers from "./ActiveUsers";
import Advertisement from "./Advertisement";
import Events from "./Events";
import NewDishes from "./NewDishes";
import PopularDishes from "./PopularDishes";
import Statistics from "./Statistics";
import "../../../css/home.css"
import ProductService from "../services/ProductService"
import { ProductCollection } from "../../../lib/enums/product.enum";
import { Dispatch } from "@reduxjs/toolkit";
import { Product } from "../../../lib/types/product";
import { setPopularDishes, setNewDishes } from "./slice";
import { useDispatch } from "react-redux";

/* REDUX SLICE */
const actionDispatch=(dispatch: Dispatch)=>({
  setPopularDishes: (data: Product[])=> 
    dispatch(setPopularDishes(data)),
  setNewDishes: (data: Product[])=> 
    dispatch(setNewDishes(data)),
})

export default function HomePage(){
  const {setPopularDishes, setNewDishes}= actionDispatch(useDispatch());
  
  useEffect(()=>{
    
    const product = new ProductService()
    product.getProducts({
      page: 1,
      limit: 4,
      order: "product_views",
      product_collection: ProductCollection.DISH,
    }).then(data=>{setPopularDishes(data);})
      .catch(err=>{console.log("err", err);})


    product.getProducts({
      page: 1,
      limit: 4,
      order: "created_at",
    }).then(data=>{setNewDishes(data)})
      .catch(err=>{console.log("err", err);})

  }, [])

  return (
        <div className="homepage">
          <Statistics />
          <PopularDishes />
          <NewDishes />
          <Advertisement />
          <ActiveUsers />
          <Events />
        </div>
    )
}