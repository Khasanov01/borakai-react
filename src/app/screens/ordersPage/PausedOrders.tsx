import TabPanel from "@mui/lab/TabPanel";
import { Box, Stack, Button } from "@mui/material";

const pausedOrders = [1, 2, 3];

export default function PausedOrders() {
  return (
    <TabPanel value={"1"}>
      <Stack>
        {pausedOrders?.length !== 0 ? (
          pausedOrders?.map((order) => {
            return (
              <Box key={order} className={"order-main-box"}>
                <Box className={"order-box-scroll"}>
                  <Box className={"orders-name-price"}>
                    <img
                      src={"/img/kebab.webp"}
                      className={"order-dish-img"}
                      alt=""
                    />
                    <p className={"title-dish"}>Kebab</p>
                    <Box className={"price-box"}>
                      <p>$10</p>
                      <img src={"/icons/close.svg"} alt="" />
                      <p>2</p>
                      <img src={"/icons/pause.svg"} alt="" />
                      <p style={{ marginLeft: "15px" }}>$20</p>
                    </Box>
                  </Box>
                  <Box className={"orders-name-price"}>
                    <img
                      src={"/img/kebab.webp"}
                      className={"order-dish-img"}
                      alt=""
                    />
                    <p className={"title-dish"}>Kebab</p>
                    <Box className={"price-box"}>
                      <p>$10</p>
                      <img src={"/icons/close.svg"} alt="" />
                      <p>2</p>
                      <img src={"/icons/pause.svg"} alt="" />
                      <p style={{ marginLeft: "15px" }}>$20</p>
                    </Box>
                  </Box>
                </Box>

                <Box className={"total-price-box"}>
                  <Box className={"box-total"}>
                    <p>Product price</p>
                    <p>$40</p>
                    <img
                      src={"/icons/plus.svg"}
                      style={{ marginLeft: "20px" }}
                      alt=""
                    />
                    <p>Delivery cost</p>
                    <p>$5</p>
                    <img
                      src={"/icons/pause.svg"}
                      style={{ marginLeft: "20px" }}
                      alt=""
                    />
                    <p>Total</p>
                    <p>$45</p>
                  </Box>
                  <Button
                    variant={"contained"}
                    color={"primary"}
                    className={"cancel-btn"}
                  >
                    CANCEL
                  </Button>
                  <Button
                    variant={"contained"}
                    color={"secondary"}
                    className={"pay-btn"}
                  >
                    PAYMENT
                  </Button>
                </Box>
              </Box>
            );
          })
        ) : (
          <Stack className={"no-data"}>
            <img
              src={"/icons/noimage-list.svg"}
              style={{ width: 300, height: 300 }}
              alt=""
            />
          </Stack>
        )}
      </Stack>
    </TabPanel>
  );
}
