import { Box, Container, Stack } from "@mui/material";
import { CssVarsProvider } from "@mui/joy/styles";
import Card from "@mui/joy/Card";
import AspectRatio from "@mui/joy/AspectRatio";
import CardOverflow from "@mui/joy/CardOverflow";
import Typography from "@mui/joy/Typography";
import { Visibility as VisibilityIcon } from "@mui/icons-material";
import Divider from "../../components/divider";
import { createSelector } from "@reduxjs/toolkit";
import { RetrieveNewDishes } from "./selector";
import { useSelector } from "react-redux";
import { serverApi } from "../../../lib/config";
import { Product } from "../../../lib/types/product";
import { ProductCollection, ProductVolume } from "../../../lib/enums/product.enum";
import { useHistory } from "react-router-dom";

/* REDUX SELECTOR */

const newDishesRetriever=createSelector(
    RetrieveNewDishes,
    (newDishes)=>({ newDishes })
)

export default function NewDishes() {
  const history=useHistory()
  const { newDishes }=useSelector(newDishesRetriever);
  
  /* HANDLERS */

  const chooseDishHandler=(id: string)=>{
    history.push(`/products/${id}`)
  }
  
  return (
    <div className={"new-products-frame"}>
      <Container>
        <Stack className={"main"}>
          <Box className={"category-title"}>Recent Menu</Box>
          <Stack className={"cards-frame"}>
            <CssVarsProvider>
              {newDishes.length !== 0 ? (
                newDishes.map((product: Product) => {
                  const imagePath: string=`${serverApi}/${product.product_images[0]}`;
                  const sizeVolume: string=product.product_collection===ProductCollection.DRINK
                    ? ProductVolume[product.product_volume] + " litre"
                    : product.product_size + " size";
                  
                  return (
                    <Card
                      key={product.id}
                      variant="outlined"
                      className={"card"}
                      onClick={()=>chooseDishHandler(product.id)}
                    >
                      <CardOverflow>
                        <div className="product-sale">{sizeVolume}</div>
                        <AspectRatio ratio="1">
                          <img src={imagePath} alt="" />
                        </AspectRatio>
                      </CardOverflow>

                      <CardOverflow variant="soft" className="product-detail">
                        <Stack className="info">
                          <Stack flexDirection={"row"}>
                            <Typography className={"title"}>
                              {product.product_name}
                            </Typography>
                            <Divider width="1" height="24" bg="#d9d9d9" />
                            <Typography className={"price"}>${product.product_price}</Typography>
                            <Divider width="1" height="24" bg="#d9d9d9" />
                            <Typography className={"views"}>
                              {product.product_views}
                              <VisibilityIcon
                                sx={{ fontSize: 20, marginLeft: "5px" }}
                              />
                            </Typography>
                          </Stack>
                        </Stack>
                      </CardOverflow>
                    </Card>
                  );
                })
              ) : (
                <Box className="no-data">New products are not available!</Box>
              )}
            </CssVarsProvider>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}