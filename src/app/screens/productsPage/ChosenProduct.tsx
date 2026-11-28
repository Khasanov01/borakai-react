import { Container, Stack, Box, CircularProgress } from "@mui/material";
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
import { setChosenProduct, setRestaurant } from "./slice";
import { Product } from "../../../lib/types/product";
import { useDispatch, useSelector } from "react-redux";
import { RetrieveChosenProduct, RetrieveRestaurant } from "./selector";
import { serverApi } from "../../../lib/config";
import MemberService from "../services/MemberService";
import { Member } from "../../../lib/types/member";
import { useGlobal } from "../../hooks/useGlobal";

/* REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setChosenProduct: (data: Product) =>
    dispatch(setChosenProduct(data)),
  setRestaurant: (data: Member) =>
    dispatch(setRestaurant(data)),
});

const restaurantRetriever = createSelector(
  RetrieveRestaurant,
  (restaurant) => ({ restaurant })
);

const chosenProductRetriever = createSelector(
  RetrieveChosenProduct,
  (chosenProduct) => ({ chosenProduct })
);

export default function ChosenProduct() {
  const { basket } = useGlobal()
  const { onAdd } = basket;
  const { product_id } = useParams<{ product_id: string }>();
  const { setRestaurant, setChosenProduct } = actionDispatch(useDispatch());
  const { restaurant } = useSelector(restaurantRetriever);
  const { chosenProduct } = useSelector(chosenProductRetriever);


  useEffect(() => {
    const product = new ProductService();
    product.getProduct(product_id)
      .then((data) => {
        setChosenProduct(data);
      })
      .catch(err => console.log("error:", err));

    const member = new MemberService();
    member.getRestaurant()
      .then((data) => {
        setRestaurant(data);
      })
      .catch((err) => console.log(err))
  }, [])

  function Loading() {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
        <CircularProgress />
      </Box>
    )
  }
  if (!chosenProduct) return <Loading />;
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
            {chosenProduct.product_images.map((ele: string, index: number) => {
              const imagePath: string = `${serverApi}/${ele}`
              if (!chosenProduct) return null;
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
            <span className={"resto-name"}>{restaurant?.member_nick}</span>
            <span className={"resto-name"}>{restaurant?.member_phone}</span>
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
              <Button variant="contained" onClick={() => {
                onAdd({
                  id: chosenProduct.id,
                  quantity: 1,
                  name: chosenProduct.product_name,
                  price: chosenProduct.product_price,
                  image: chosenProduct.product_images[0],
                })
              }}>Add To Basket</Button>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}