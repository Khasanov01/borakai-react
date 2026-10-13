import { Box, Button, Container, Stack } from "@mui/material";
import {
  Search as SearchIcon,
  MonetizationOn as MonetizationOnIcon,
  RemoveRedEye as RemoveRedEyeIcon,
} from "@mui/icons-material";
import Badge from "@mui/material/Badge";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";

const products = [
  { id: 1, product_name: "Lavash", count: 11, imagePath: "/img/lavash.webp" },
  { id: 2, product_name: "Kebab", count: 5, imagePath: "/img/kebab.webp" },
  { id: 3, product_name: "Lavash", count: 0, imagePath: "/img/lavash.webp" },
  { id: 4, product_name: "Kebab", count: 14, imagePath: "/img/kebab.webp" },
  { id: 5, product_name: "Lavash", count: 71, imagePath: "/img/lavash.webp" },
  { id: 6, product_name: "Kebab", count: 12, imagePath: "/img/kebab.webp" },
  { id: 7, product_name: "Lavash", count: 7, imagePath: "/img/lavash.webp" },
  { id: 8, product_name: "Kebab", count: 0, imagePath: "/img/kebab.webp" },
];

export default function Products() {
  return (
    <div className={"products"}>
      <Container>
        <Stack flexDirection={"column"} alignItems={"center"}>
          <Stack className={"avatar-big-box"}>
            <Stack className={"top-text"}>
              <p>Borakai Restaurant</p>
              <Stack className={"single-search-big-box"}>
                <input
                  type={"search"}
                  className={"single-search-input"}
                  name={"singleResearch"}
                  placeholder={"Type here"}
                />
                <Button
                  className={"single-button-search"}
                  variant="contained"
                  endIcon={<SearchIcon />}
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
                color={"secondary"}
                className={"order"}
              >
                New
              </Button>
              <Button
                variant={"contained"}
                color={"primary"}
                className={"order"}
              >
                Price
              </Button>
              <Button
                variant={"contained"}
                color={"primary"}
                className={"order"}
              >
                Views
              </Button>
            </Stack>
          </Stack>

          <Stack className={"list-category-section"}>
            <Stack className={"product-category"}>
              <div className={"category-main"}>
                <Button variant={"contained"} color={"secondary"}>
                  Other
                </Button>
                <Button variant={"contained"} color={"secondary"}>
                  Dessert
                </Button>
                <Button variant={"contained"} color={"secondary"}>
                  Drink
                </Button>
                <Button variant={"contained"} color={"secondary"}>
                  Salad
                </Button>
                <Button variant={"contained"} color={"primary"}>
                  Dish
                </Button>
              </div>
            </Stack>

            <Stack className={"product-wrapper"}>
              {products.length !== 0 ? (
                products.map((product) => {
                  return (
                    <Stack key={product.id} className={"product-card"}>
                      <Stack
                        className={"product-img"}
                        sx={{ backgroundImage: `url(${product.imagePath})` }}
                      >
                        <div className={"product-sale"}>NORMAL</div>
                        <Button className={"shop-btn"}>
                          <img
                            src={"/icons/shopping-cart.svg"}
                            style={{ display: "flex" }}
                          />
                        </Button>
                        <Button className={"view-btn"} sx={{ right: "36px" }}>
                          <Badge badgeContent={product.count} color="secondary">
                            <RemoveRedEyeIcon
                              sx={{
                                color: product.count === 0 ? "gray" : "white",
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
                          {14}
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
              count={3}
              page={1}
              renderItem={(item) => (
                <PaginationItem
                  {...item}
                  color={"secondary"}
                />
              )}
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