import { Box, Button, Container, ListItemIcon, Menu, MenuItem, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import { useGlobal } from "../../hooks/useGlobal";
import { Logout } from "@mui/icons-material";
import { serverApi } from "../../../lib/config";

interface OtherNavbarType{
  handleLogoutRequest: ()=> void;
}

export default function OtherNavbar(props: OtherNavbarType) {
  const {handleLogoutRequest}=props;
  const { anchor, setAnchor, setLoginOpen, authMember } = useGlobal();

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
                <Button variant="contained" 
                  className="login-button"
                  onClick={()=>setLoginOpen(true)}
                >
                  Login
                </Button>
              </Box>
            ) : (
              <img
                className="user-avatar"
                src={
                  authMember?.member_image 
                    ? `${serverApi}/${authMember.member_image}` 
                    : "/icons/default-user.svg"
                  }
                aria-haspopup={"true"}
                onClick={(e)=> setAnchor(e.currentTarget)}
              />
            )}
            <Menu
              anchorEl={anchor}
              id="account-menu"
              open={Boolean(anchor)}
              onClose={() => setAnchor(null)}
              onClick={() => setAnchor(null)}
              PaperProps={{
                elevation: 0,
                sx: {
                  overflow: "visible",
                  filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                  mt: 1.5,
                  "& .MuiAvatar-root": {
                    width: 32,
                    height: 32,
                    ml: -0.5,
                    mr: 1,
                  },
                  "&:before": {
                    content: '""',
                    display: "block",
                    position: "absolute",
                    top: 0,
                    right: 14,
                    width: 10,
                    height: 10,
                    bgcolor: "background.paper",
                    transform: "translateY(-50%) rotate(45deg)",
                    zIndex: 0,
                  },
                },
              }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <MenuItem onClick={handleLogoutRequest}>
                <ListItemIcon>
                  <Logout fontSize="small" style={{ color: "blue" }} />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
