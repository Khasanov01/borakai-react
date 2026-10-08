import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function HomeNavbar() {
  return (
    <div className="home-navbar">
      <Container className={"navbar-container"}>
        <Stack className={"menu"} >
          <Stack className={"links"} >
            <Box className={"hover-line"}>
                <NavLink className={"nav-text"} to={"/"} activeClassName="underline">Home</NavLink>
            </Box>
            <Box className={"hover-line"}>
                <NavLink className={"nav-text"} to={"/products"}>Products</NavLink>
            </Box>
            <Box className={"hover-line"}>
                <NavLink className={"nav-text"} to={"/help"}>Help</NavLink>
            </Box>
            <Box>
                <Button className={"login-button"} variant="contained">
                    Login
                </Button>
            </Box>
          </Stack>
        </Stack>
        <Stack>2</Stack>
      </Container>
    </div>
  );
}