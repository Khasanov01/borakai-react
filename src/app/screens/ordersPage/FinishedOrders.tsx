import TabPanel from "@mui/lab/TabPanel";
import { Box, Stack } from "@mui/material";

const finishedOrders: any[] = [];

export default function FinishedOrders() {
  return (
    <TabPanel value={"3"}>
      <Stack>
        {finishedOrders?.length !== 0 ? (
          finishedOrders?.map((order) => {
            return (
              <Box key={order} className={"order-main-box"}>
                <Box className={"order-box-scroll"}>
                  <Box className={"orders-name-price"}>
                    <img
                      src={"/img/cutlet.webp"}
                      className={"order-dish-img"}
                      alt=""
                    />
                    <p className={"title-dish"}>Cutlet</p>
                    <Box className={"price-box"}>
                      <p>$5</p>
                      <img src={"/icons/close.svg"} alt="" />
                      <p>3</p>
                      <img src={"/icons/pause.svg"} alt="" />
                      <p style={{ marginLeft: "15px" }}>$15</p>
                    </Box>
                  </Box>
                </Box>

                <Box className={"total-price-box"}>
                  <Box className={"box-total"}>
                    <p>Product price</p>
                    <p>$15</p>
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
                    <p>$20</p>
                  </Box>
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
