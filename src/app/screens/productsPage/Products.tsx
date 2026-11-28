import { Box, Button, Container, Stack } from "@mui/material";
import {
  Search as SearchIcon,
  MonetizationOn as MonetizationOnIcon,
  RemoveRedEye as RemoveRedEyeIcon,
} from "@mui/icons-material";
import Badge from "@mui/material/Badge";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import { ChangeEvent, useEffect, useState } from "react";
import ProductService from "../services/ProductService";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { ProductCollection, ProductVolume } from "../../../lib/enums/product.enum";
import { setProducts } from "./slice";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { RetrieveProducts } from "./selector";
import { serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { useGlobal } from "../../hooks/useGlobal";

/* REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) =>
    dispatch(setProducts(data)),
});
const productsRetriever = createSelector(
  RetrieveProducts,
  (products) => ({ products })
);

export default function Products() {
  const { brand, basket } = useGlobal()
  const { onAdd } = basket;
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever);
  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 8,
    order: "created_at",
    product_collection: ProductCollection.DISH,
    search: "",
  });

  const [searchText, setSearchText] = useState<string>("");
  const history = useHistory();

  useEffect(() => {
    const product = new ProductService();
    product.getProducts(productSearch)
      .then((data) => {
        setProducts(data);
      })
      .catch(err => console.log(err))
  }, [productSearch]); //componentDidUpdate

  useEffect(() => {
    if (searchText === "") setProductSearch({ ...productSearch, search: "" })
  }, [searchText]);

  /* HANDLERS */

  const searchCollectionHandler = (collection: ProductCollection) => {
    productSearch.page = 1;
    productSearch.product_collection = collection;
    setProductSearch({ ...productSearch });
  };

  const searchOrderHandler = (order: string) => {
    setProductSearch({ ...productSearch, page: 1, order });
  };

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    console.log("event:", e);
    setProductSearch({ ...productSearch, page: value });
  };

  const searchProductHandler = () => {
    setProductSearch({ ...productSearch, search: searchText });
  };

  const chooseDishHandler = (id: string) => {
    history.push(`/products/${id}`)
  }

  return (
    <div className={"products"}>
      <Container>
        <Stack flexDirection={"column"} alignItems={"center"}>
          <Stack className={"avatar-big-box"}>
            <Stack className={"top-text"}>
              <p>{brand} Restaurant</p>
              <Stack className={"single-search-big-box"}>
                <input
                  type={"search"}
                  className={"single-search-input"}
                  name={"singleResearch"}
                  placeholder={"Type here"}
                  value={searchText}
                  onChange={(e: any) => setSearchText(e.target.value)}
                  onKeyDown={(e: any) => {
                    if (e.key === "Enter") searchProductHandler();
                  }}
                />
                <Button
                  className={"single-button-search"}
                  variant="contained"
                  endIcon={<SearchIcon />}
                  onClick={searchProductHandler}
                >
                  SEARCH
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Stack className={"dishes-filter-section"}>
            <Stack className={"dishes-filter"}>
              <Button
                variant={"contained"}
                color={productSearch.order == "created_at"
                  ? "primary"
                  : "secondary"}
                className={"order"}
                onClick={() => {
                  searchOrderHandler("created_at")
                }}
              >
                New
              </Button>
              <Button
                variant={"contained"}
                color={productSearch.order == "product_price"
                  ? "primary"
                  : "secondary"}
                className={"order"}
                onClick={() => {
                  searchOrderHandler("product_price")
                }}
              >
                Price
              </Button>
              <Button
                variant={"contained"}
                color={productSearch.order == "product_views"
                  ? "primary"
                  : "secondary"}
                className={"order"}
                onClick={() => {
                  searchOrderHandler("product_views")
                }}
              >
                Views
              </Button>
            </Stack>
          </Stack>

          <Stack className={"list-category-section"}>
            <Stack className={"product-category"}>
              <div className={"category-main"}>
                <Button variant={"contained"}
                  color={productSearch.product_collection == ProductCollection.OTHER ? "primary" : "secondary"}
                  onClick={() => {
                    searchCollectionHandler(ProductCollection.OTHER)
                  }}>
                  Other
                </Button>
                <Button variant={"contained"}
                  color={productSearch.product_collection == ProductCollection.DESSERT ? "primary" : "secondary"}
                  onClick={() => {
                    searchCollectionHandler(ProductCollection.DESSERT)
                  }}>
                  Dessert
                </Button>
                <Button variant={"contained"}
                  color={productSearch.product_collection == ProductCollection.DRINK ? "primary" : "secondary"}
                  onClick={() => {
                    searchCollectionHandler(ProductCollection.DRINK)
                  }}>
                  Drink
                </Button>
                <Button variant={"contained"}
                  color={productSearch.product_collection == ProductCollection.SALAD ? "primary" : "secondary"}
                  onClick={() => {
                    searchCollectionHandler(ProductCollection.SALAD)
                  }}>
                  Salad
                </Button>
                <Button
                  variant={"contained"}
                  color={productSearch.product_collection == ProductCollection.DISH ? "primary" : "secondary"}
                  onClick={() => {
                    searchCollectionHandler(ProductCollection.DISH)
                  }}>
                  Dish
                </Button>
              </div>
            </Stack>

            <Stack className={"product-wrapper"}>
              {products.length !== 0 ? (
                products.map((product: Product) => {
                  const imagePath: string = `${serverApi}/${product.product_images[0]}`;
                  const sizeVolume: string = product.product_collection === ProductCollection.DRINK
                    ? ProductVolume[product.product_volume] + " litre"
                    : product.product_size + " size";

                  return (
                    <Stack key={product.id}
                      className={"product-card"}
                      onClick={() => chooseDishHandler(product.id)}
                    >
                      <Stack
                        className={"product-img"}
                        sx={{ backgroundImage: `url(${imagePath})` }}
                      >
                        <div className={"product-sale"}>{sizeVolume}</div>
                        <Button className={"shop-btn"} onClick={(e: any) => {
                          e.stopPropagation();
                          onAdd({
                            id: product.id,
                            quantity: 1,
                            name: product.product_name,
                            price: product.product_price,
                            image: product.product_images[0],
                          });
                        }}>
                          <img
                            src={"/icons/shopping-cart.svg"}
                            style={{ display: "flex" }}
                          />
                        </Button>
                        <Button className={"view-btn"} sx={{ right: "36px" }}>
                          <Badge badgeContent={product.product_views} color="secondary">
                            <RemoveRedEyeIcon
                              sx={{
                                color: product.product_views === 0 ? "gray" : "white",
                              }}
                            />
                          </Badge>
                        </Button>
                      </Stack>
                      <Box className={"product-desc"}>
                        <span className={"product-title"}>
                          {product.product_name}
                        </span>
                        <div className={"product-price"}>
                          <MonetizationOnIcon />
                          {product.product_price}
                        </div>
                      </Box>
                    </Stack>
                  );
                })
              ) : (
                <div className={"no-data"}>No products left!</div>
              )}
            </Stack>
          </Stack>

          <Stack className={"pagination-section"}>
            <Pagination
              count={products.length !== 0
                ? productSearch.page + 1
                : productSearch.page
              }
              page={productSearch.page}
              renderItem={(item) => (
                <PaginationItem
                  {...item}
                  color={"secondary"}
                />
              )}
              onChange={paginationHandler}
            />
          </Stack>
        </Stack>
      </Container>

      <div className={"brands-logo"}>
        <Container className={"family-brands"}>
          <Box className={"category-title"}>Our Professional Chefs</Box>
          <Stack className={"restaurant-avatars"}>
            <Box className={"restaurant-avatar"}>
              <img src={"/img/chef-justin.webp"} alt="" />
            </Box>
            <Box className={"restaurant-avatar"}>
              <img src={"/img/chef-john.webp"} alt="" />
            </Box>
            <Box className={"restaurant-avatar"}>
              <img src={"/img/chef-nora.webp"} alt="" />
            </Box>
            <Box className={"restaurant-avatar"}>
              <img src={"/img/chef-shawn.webp"} alt="" />
            </Box>
          </Stack>
        </Container>
      </div>

      <div className={"address"}>
        <Container>
          <Box className={"category-title"}>Our address</Box>
          <iframe
            style={{ marginTop: "30px" }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.2796123498877!2d29.001664376483474!3d41.02113331841315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9eb9d5985dd%3A0x7d6a595a70bd881a!2zS8SxeiBLdWxlc2k!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s"
            width="100%"
            height="500"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </Container>
      </div>
    </div>
  );
}