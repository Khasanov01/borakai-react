import { Container, Stack, Box } from "@mui/material";
import { RemoveRedEye as RemoveRedEyeIcon } from "@mui/icons-material";
import Divider from "../../components/divider";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
// @ts-ignore
import { Swiper, SwiperSlide } from "swiper/react";
// @ts-ignore
import { Navigation, FreeMode, Thumbs } from "swiper";
// @ts-ignore
import "swiper/css/bundle";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import ProductService from "../services/ProductService";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { setChosenProduct } from "./slice";
import { Product } from "../../../lib/types/product";
import { useDispatch, useSelector } from "react-redux";
import { RetrieveChosenProduct } from "./selector";
import { serverApi } from "../../../lib/config";

/* REDUX SLICE & SELECTOR */
const actionDispatch=(dispatch: Dispatch)=>({
  setChosenProduct: (data: Product)=> 
    dispatch(setChosenProduct(data)),
});

const chosenProductRetriever=createSelector(
    RetrieveChosenProduct,
    (chosenProduct)=>({ chosenProduct })
);

export default function ChosenProduct() {
  const { product_id }=useParams<{product_id: string}>();
  const { setChosenProduct }=actionDispatch(useDispatch());
  const { chosenProduct }=useSelector(chosenProductRetriever);

  useEffect(()=>{
    const product= new ProductService();
    product.getProduct(product_id)
    .then((data)=>{
      setChosenProduct(data);
    })
    .catch(err=>console.log("error:", err))
  },[])

  return (
    <div className={"chosen-product"}>
      <Box className={"title"}>Product Detail</Box>
      <Container className={"product-container"}>
        <Stack className={"chosen-product-slider"}>
          <Swiper
            loop={true}
            spaceBetween={10}
            navigation={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {chosenProduct.product_images.map((ele: string, index: number)=>{
              const imagePath: string=`${serverApi}/${ele}`
              
              return (
                <SwiperSlide key={index}>
                  <img className="slider-image" src={imagePath} />
                </SwiperSlide>
              )
            })}
          </Swiper>
        </Stack>
        <Stack className={"chosen-product-info"}>
          <Box className={"info-box"}>
            <strong className={"product-name"}>{chosenProduct?.product_name}</strong>
            <span className={"resto-name"}>Borakai</span>
            <span className={"resto-name"}>010-2469-4424</span>
            <Box className={"rating-box"}>
              <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
              <div className={"evaluation-box"}>
                <div className={"product-view"}>
                  <RemoveRedEyeIcon sx={{ mr: "10px" }} />
                  <span>{chosenProduct?.product_views}</span>
                </div>
              </div>
            </Box>
            <p className={"product-desc"}>{chosenProduct?.product_desc 
            ? chosenProduct.product_desc
            : "No Description"}
            </p>
            <Divider height="1" width="100%" bg="#000000" />
            <div className={"product-price"}>
              <span>Price:</span>
              <span>${chosenProduct?.product_price}</span>
            </div>
            <div className={"button-box"}>
              <Button variant="contained">Add To Basket</Button>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}