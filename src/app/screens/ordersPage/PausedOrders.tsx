import TabPanel from "@mui/lab/TabPanel";
import { Box, Stack, Button } from "@mui/material";
import { createSelector } from "@reduxjs/toolkit";
import { RetrievePausedOrders } from "./selector";
import { useSelector } from "react-redux";
import { Order, OrderItem, UpdateOrderInput } from "../../../lib/types/order";
import { DETAIL, serverApi } from "../../../lib/config";
import { T } from "../../../lib/types/common";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobal } from "../../hooks/useGlobal";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../services/OrderService";

/* REDUX SELECTOR */

const pausedOrdersRetriever = createSelector(
  RetrievePausedOrders,
  (pausedOrders) => ({ pausedOrders })
)

interface PausedOrdersType{
  setValue: (input: string)=> void;

}

export default function PausedOrders(props: PausedOrdersType) {
  const {setValue}=props
  const { pausedOrders } = useSelector(pausedOrdersRetriever);
  const {authMember, setOrderBuilder}=useGlobal()
  /*  HANDLERS */

  const deleteOrderHandler = async (e: T) => {
    try {
      if(!authMember) throw new Error(DETAIL.NOT_AUTHENTICATED)
      
      const order_id=e.target.value
      const input: UpdateOrderInput={
        order_id: order_id,
        order_status: OrderStatus.DELETE,

      }
      const confirmation= window.confirm("Do you want to delete the order?")
      if(confirmation){
        const order= new OrderService()
        await order.updateOrder(input);
        setOrderBuilder(new Date())
      }
    } catch (err) {
      console.log(err)
      sweetErrorHandling(err)
    }
  }

  const processOrderHandler = async (e: T) => {
    try {
      if(!authMember) throw new Error(DETAIL.NOT_AUTHENTICATED)
      /* PAYMENT PROCESS */
      
      const order_id=e.target.value
      const input: UpdateOrderInput={
        order_id: order_id,
        order_status: OrderStatus.PROCESS,

      }
      const confirmation= window.confirm("Do you want to proceed with payment?")
      if(confirmation){
        const order= new OrderService()
        await order.updateOrder(input);
        setValue("2")
        setOrderBuilder(new Date())
      }
    } catch (err) {
      console.log(err)
      sweetErrorHandling(err)
    }
  }

  return (
    <TabPanel value={"1"}>
      <Stack>
        {pausedOrders?.length !== 0 ? (
          pausedOrders?.map((order: Order) => {
            const { id, order_total, orderitems, order_delivery } = order
            return (
              <Box key={id} className={"order-main-box"}>
                <Box className={"order-box-scroll"}>
                  {orderitems?.map((item: OrderItem) => {
                    const { product, item_price, item_quantity } = item
                    const imagePath: string = `${serverApi}/${product?.product_images[0]}`

                    return (
                      <Box key={item.id} className={"orders-name-price"}>
                        <img
                          src={imagePath}
                          className={"order-dish-img"}
                          alt=""
                        />
                        <p className={"title-dish"}>{product.product_name}</p>
                        <Box className={"price-box"}>
                          <p>${item_price}</p>
                          <img src={"/icons/close.svg"} alt="" />
                          <p>{item_quantity}</p>
                          <img src={"/icons/pause.svg"} alt="" />
                          <p style={{ marginLeft: "15px" }}>${item_quantity * item_price}</p>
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
                  <Button
                    value={id}
                    variant={"contained"}
                    color={"primary"}
                    className={"cancel-btn"}
                    onClick={deleteOrderHandler}
                  >
                    CANCEL
                  </Button>
                  <Button
                    value={id}
                    variant={"contained"}
                    color={"secondary"}
                    className={"pay-btn"}
                    onClick={processOrderHandler}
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
