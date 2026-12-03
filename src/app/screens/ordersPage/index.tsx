import { useState, SyntheticEvent, useEffect } from "react";
import { Container, Stack, Box } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import { LocationOn as LocationOnIcon } from "@mui/icons-material";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import "../../../css/order.css";
import { Order, OrderInquiry } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../services/OrderService";
import { useGlobal } from "../../hooks/useGlobal";
import { useHistory } from "react-router-dom";
import { Dispatch } from "@reduxjs/toolkit";
import { setFinishedOrders, setPausedOrders, setProcessOrders } from "./slice";
import { useDispatch } from "react-redux";

/* REDUX SLICE */
const actionDispatch=(dispatch: Dispatch)=>({
  setPausedOrders: (data: Order[])=> 
    dispatch(setPausedOrders(data)),
  setProcessOrders: (data: Order[])=> 
    dispatch(setProcessOrders(data)),
  setFinishedOrders: (data: Order[])=> 
    dispatch(setFinishedOrders(data)),
})

export default function OrdersPage() {
  const {authMember, orderBuilder}=useGlobal()
  const history=useHistory()
  const [value, setValue] = useState("1");

  const{setPausedOrders, setProcessOrders, setFinishedOrders}=actionDispatch(useDispatch());

  const orderInquiry: OrderInquiry={
    page: 1,
    limit: 5, 
    order_status: OrderStatus.PAUSE
  }

  useEffect(()=>{
    const order=new OrderService();
    order
     .getMyOrders(orderInquiry)
     .then(data=>{
      setPausedOrders(data)
     })
     .catch((err)=>console.log(err))

    order
     .getMyOrders({...orderInquiry, order_status: OrderStatus.PROCESS})
     .then(data=>{
      setProcessOrders(data)
     })
     .catch((err)=>console.log(err))

    order
     .getMyOrders({...orderInquiry, order_status: OrderStatus.FINISH})
     .then(data=>{
      setFinishedOrders(data)
     })
     .catch((err)=>console.log(err))
  }, [orderBuilder])

  /** HANDLERS **/

  const handleChange = (e: SyntheticEvent, newValue: string) => {
    console.log("event:", e);
    setValue(newValue);
  };

  if(!authMember) history.push("/")
  return (
    <div className={"order-page"}>
      <Container className={"order-container"}>
        <Stack className={"order-left"}>
          <TabContext value={value}>
            <Box className={"order-nav-frame"}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs
                  value={value}
                  onChange={handleChange}
                  aria-label="basic tabs example"
                  className={"table_list"}
                >
                  <Tab
                    className={"tab-status"}
                    label="PAUSED ORDERS"
                    value={"1"}
                  />
                  <Tab
                    className={"tab-status"}
                    label="PROCESS ORDERS"
                    value={"2"}
                  />
                  <Tab
                    className={"tab-status"}
                    label="FINISHED ORDERS"
                    value={"3"}
                  />
                </Tabs>
              </Box>
            </Box>

            <Stack className={"order-main-content"}>
              <PausedOrders setValue={setValue}/>
              <ProcessOrders setValue={setValue}/>
              <FinishedOrders />
            </Stack>
          </TabContext>
        </Stack>

        <Stack className={"order-right"}>
          <Box className={"order-info-box"}>
            <Box className={"member-box"}>
              <div className={"order-user-img"}>
                <img
                  src={"/icons/default-user.svg"}
                  className={"order-user-avatar"}
                  alt=""
                />
                <div className={"order-user-icon-box"}>
                  <img
                    src={"/icons/user-badge.svg"}
                    className={"order-user-prof-img"}
                    alt=""
                  />
                </div>
              </div>
              <span className={"order-user-name"}>Martin</span>
              <span className={"order-user-prof"}>User</span>
            </Box>
            <Box className={"liner"} />
            <Box className={"order-user-address"}>
              <div style={{ display: "flex" }}>
                <LocationOnIcon />
              </div>
              <span className={"spec-address-txt"}>South Korea, Busan</span>
            </Box>
          </Box>

          <Box className={"order-info-box"} style={{ padding: "15px" }}>
            <input
              type={"text"}
              name={"cardNumber"}
              placeholder={"Card number : **** 4090 2002 7495"}
              className={"card-input"}
            />
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
                marginTop: "10px",
              }}
            >
              <input
                type={"text"}
                name={"cardPeriod"}
                placeholder={"07 / 24"}
                className={"card-half-input"}
              />
              <input
                type={"text"}
                name={"cardCVV"}
                placeholder={"CVV : 010"}
                className={"card-half-input"}
              />
            </div>
            <input
              type={"text"}
              name={"cardName"}
              placeholder={"Justin Robertson"}
              className={"card-input"}
              style={{ marginTop: "10px" }}
            />
            <div className={"card-icon-box"}>
              <img src={"/icons/western-card.svg"} alt="" />
              <img src={"/icons/master-card.svg"} alt="" />
              <img src={"/icons/paypal-card.svg"} alt="" />
              <img src={"/icons/visa-card.svg"} alt="" />
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}