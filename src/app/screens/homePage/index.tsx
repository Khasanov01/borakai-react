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

export default function HomePage(){
  useEffect(()=>{
    console.log("componentdidmount: baackend data fetch")
    const product = new ProductService()
    product.getProducts({
      page: 1,
      limit: 4,
      order: "product_views",
      product_collection: ProductCollection.DISH,
    }).then(data=>{
      console.log("data", data);
    }).catch(err=>{
      console.log("err", err);
    })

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