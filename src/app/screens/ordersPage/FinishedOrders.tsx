import TabPanel from "@mui/lab/TabPanel";
import { Box, Stack } from "@mui/material";
import { createSelector } from "@reduxjs/toolkit";
import { RetrieveFinishedOrders } from "./selector";
import { useSelector } from "react-redux";
import { Order, OrderItem } from "../../../lib/types/order";
import { serverApi } from "../../../lib/config";

/* REDUX SELECTOR */

const finishedOrdersRetriever = createSelector(
  RetrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders })
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);
  return (
    <TabPanel value={"3"}>
      <Stack>
        {finishedOrders?.length !== 0 ? (
          finishedOrders?.map((order: Order) => {
            const { id, order_total, orderitems, order_delivery } = order;
            return (
              <Box key={id} className={"order-main-box"}>
                <Box className={"order-box-scroll"}>
                  {orderitems?.map((item: OrderItem) => {
                    const { product, item_price, item_quantity } = item;
                    const imagePath: string = `${serverApi}/${product?.product_images[0]}`;
                    return (
                      <Box key={item.id} className={"orders-name-price"}>
                        <img
                          src={imagePath}
                          className={"order-dish-img"}
                          alt=""
                        />
                        <p className={"title-dish"}>{product?.product_name}</p>
                        <Box className={"price-box"}>
                          <p>${item_price}</p>
                          <img src={"/icons/close.svg"} alt="" />
                          <p>{item_quantity}</p>
                          <img src={"/icons/pause.svg"} alt="" />
                          <p style={{ marginLeft: "15px" }}>
                            ${item_quantity * item_price}
                          </p>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>

                <Box className={"total-price-box"}>
                  <Box className={"box-total"}>
                    <p>Product price</p>
                    <p>${order_total - order_delivery}</p>
                    <img
                      src={"/icons/plus.svg"}
                      style={{ marginLeft: "20px" }}
                      alt=""
                    />
                    <p>Delivery cost</p>
                    <p>${order_delivery}</p>
                    <img
                      src={"/icons/pause.svg"}
                      style={{ marginLeft: "20px" }}
                      alt=""
                    />
                    <p>Total</p>
                    <p>${order_total}</p>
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
