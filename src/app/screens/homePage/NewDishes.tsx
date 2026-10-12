import { Box, Container, Stack } from "@mui/material";
import { CssVarsProvider } from "@mui/joy/styles";
import Card from "@mui/joy/Card";
import AspectRatio from "@mui/joy/AspectRatio";
import CardOverflow from "@mui/joy/CardOverflow";
import Typography from "@mui/joy/Typography";
import { Visibility as VisibilityIcon } from "@mui/icons-material";
import Divider from "../../components/divider";

const newDishes = [
  { id: 1, product_name: "Fish", imagePath: "img/food-city.webp" },
  { id: 2, product_name: "Kebab", imagePath: "img/kebab-fresh.webp" },
  { id: 3, product_name: "Fish", imagePath: "img/food-city.webp" },
  { id: 4, product_name: "Kebab", imagePath: "img/kebab-fresh.webp" },
];

export default function NewDishes() {
  return (
    <div className={"new-products-frame"}>
      <Container>
        <Stack className={"main"}>
          <Box className={"category-title"}>Recent Menu</Box>
          <Stack className={"cards-frame"}>
            <CssVarsProvider>
              {newDishes.length !== 0 ? (
                newDishes.map((product: any) => {
                  return (
                    <Card
                      key={product.id}
                      variant="outlined"
                      className={"card"}
                    >
                      <CardOverflow>
                        <div className="product-sale">NORMAL</div>
                        <AspectRatio ratio="1">
                          <img src={product.imagePath} alt="" />
                        </AspectRatio>
                      </CardOverflow>

                      <CardOverflow variant="soft" className="product-detail">
                        <Stack className="info">
                          <Stack flexDirection={"row"}>
                            <Typography className={"title"}>
                              {product.product_name}
                            </Typography>
                            <Divider width="1" height="24" bg="#d9d9d9" />
                            <Typography className={"price"}>$15</Typography>
                            <Divider width="1" height="24" bg="#d9d9d9" />
                            <Typography className={"views"}>
                              41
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