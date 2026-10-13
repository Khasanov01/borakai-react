import TabPanel from "@mui/lab/TabPanel";
import { Box, Stack, Button } from "@mui/material";

const processOrders = [1, 2];

export default function ProcessOrders() {
  return (
    <TabPanel value={"2"}>
      <Stack>
        {processOrders?.length !== 0 ? (
          processOrders?.map((order) => {
            return (
              <Box key={order} className={"order-main-box"}>
                <Box className={"order-box-scroll"}>
                  <Box className={"orders-name-price"}>
                    <img
                      src={"/img/lavash.webp"}
                      className={"order-dish-img"}
                      alt=""
                    />
                    <p className={"title-dish"}>Lavash</p>
                    <Box className={"price-box"}>
                      <p>$12</p>
                      <img src={"/icons/close.svg"} alt="" />
                      <p>9</p>
                      <img src={"/icons/pause.svg"} alt="" />
                      <p style={{ marginLeft: "15px" }}>$108</p>
                    </Box>
                  </Box>
                </Box>

                <Box className={"total-price-box"}>
                  <Box className={"box-total"}>
                    <p>Product price</p>
                    <p>$108</p>
                    <img
                      src={"/icons/plus.svg"}
                      style={{ marginLeft: "20px" }}
                      alt=""
                    />
                    <p>delivery cost</p>
                    <p>$0</p>
                    <img
                      src={"/icons/pause.svg"}
                      style={{ marginLeft: "20px" }}
                      alt=""
                    />
                    <p>Total</p>
                    <p>$108</p>
                  </Box>
                  <p className={"data-compl"}>25-12-23 14:53</p>
                  <Button
                    variant={"contained"}
                    color={"primary"}
                    className={"verify-btn"}
                  >
                    VERIFY TO FULFIL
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
