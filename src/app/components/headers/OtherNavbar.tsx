import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";

export default function OtherNavbar() {
  const authMember = null;

  return (
    <div className="other-navbar">
      <Container className="navbar-container">
        <Stack className="menu">
          <Box>
            <NavLink to="/"></NavLink>
          </Box>
          <Stack className="links">
            <Box className={"hover-line"}>
              <NavLink className={"nav-text"} to="/">
                Home
              </NavLink>
            </Box>
            <Box className={"hover-line"}>
              <NavLink
                className={"nav-text"}
                to="/products"
                activeClassName={"underline"}
              >
                Products
              </NavLink>
            </Box>
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink
                  className={"nav-text"}
                  to="/orders"
                  activeClassName={"underline"}
                >
                  Orders
                </NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink
                  className={"nav-text"}
                  to="/member-page"
                  activeClassName={"underline"}
                >
                  My Page
                </NavLink>
              </Box>
            ) : null}
            <Box className={"hover-line"}>
              <NavLink
                className={"nav-text"}
                to="/help"
                activeClassName={"underline"}
              >
                Help
              </NavLink>
            </Box>
            <Basket />

            {!authMember ? (
              <Box>
                <Button variant="contained" className="login-button">
                  Login
                </Button>
              </Box>
            ) : (
              <img
                className="user-avatar"
                src={"/icons/default-user.svg"}
                aria-haspopup={"true"}
              />
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
