import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import { useState } from "react";

export default function HomeNavbar() {
  const authMember = null;
  const[count, setCount]=useState<number>(1);

  const buttonHandler =()=>{
    setCount(count+1);
  };

  return (
    <div className="home-navbar">
      <Container className={"navbar-container"}>
        <Stack className={"menu"}>
          <Stack className={"links"}>
            <Box className={"hover-line"}>
              <NavLink className={"nav-text"} to={"/"} activeClassName="underline">
                Home
              </NavLink>
            </Box>
            <Box className={"hover-line"}>
              <NavLink className={"nav-text"} to={"/products"}>
                Products
              </NavLink>
            </Box>

            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink className={"nav-text"} to={"/orders"}>
                  Orders
                </NavLink>
              </Box>
            ) : null}

            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink className={"nav-text"} to={"/member-page"}>
                  My Page
                </NavLink>
              </Box>
            ) : null}

            <Box className={"hover-line"}>
              <NavLink className={"nav-text"} to={"/help"}>
                Help
              </NavLink>
            </Box>

            <Basket></Basket>


            {!authMember ? (
              <Box>
                <Button className={"login-button"} variant="contained">
                  Login
                </Button>
              </Box>
            ) : (
              <img className={"user-avatar"} src={"/icons/default-user.svg"} />
            )}
          </Stack>
        </Stack>
        <Stack className={"header-detail"}>
          <Box className="head-main-txt">World's Most Delicious Cousine</Box>
          <Box className="wel-txt">The Choice, not just a choice</Box>
          <Box className="service-txt">{count} hours service</Box>
          <Box className="signup">
            {!authMember ? (
              <Button className="signup-button" 
               variant="contained"
               onClick={buttonHandler}>
                SIGN UP
              </Button>
            ) : null}
          </Box>
        </Stack>
      </Container>
    </div>
  );
}