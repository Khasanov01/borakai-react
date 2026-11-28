import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useGlobal } from "../../hooks/useGlobal";

const Footers = styled.div`
  width: 100%;
  min-height: 590px;
  height: auto;
  display: flex;
  background: #211f2bed;
  background-size: cover;
`;

export default function Footer() {
  const { brand } = useGlobal()
  const authMember = null;

  return (
    <Footers>
      <Container>
        <Stack direction="row" sx={{ mt: "94px" }}>
          <Stack direction="column" style={{ width: "340px" }}>
            <Box className={"foot-borakai"}>{brand?.toUpperCase()}</Box>
            <Box className={"foot-desc-txt"}>
              Focusing on the gourmet Turkish breakfast as well as the youth
              society, Restaurant {brand} aims to bring the best cuisine back.
              Restaurant {brand} creates an illusion with its cuisine.
            </Box>
            <Box className="sns-context" sx={{ cursor: "pointer" }}>
              <img src={"/icons/facebook.svg"} />
              <img src={"/icons/twitter.svg"} />
              <img src={"/icons/instagram.svg"} />
              <img src={"/icons/youtube.svg"} />
            </Box>
          </Stack>
          <Stack sx={{ ml: "288px" }} direction="row">
            <Stack>
              <Box>
                <Box className={"foot-category-title"}>Fields</Box>
                <Box className={"foot-category-link"}>
                  <Link to="/">Home</Link>
                  <Link to="/products">Products</Link>
                  {authMember && <Link to="/orders">Orders</Link>}
                  <Link to="/help">Help</Link>
                </Box>
              </Box>
            </Stack>
            <Stack sx={{ ml: "100px" }}>
              <Box>
                <Box className={"foot-category-title"}>Find us</Box>
                <Box
                  className={"foot-category-link"}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    mt: "20px",
                    justifyContent: "space-between",
                  }}
                >
                  <Box className={"find-us"} sx={{ display: "flex", flexDirection: "row" }}>
                    <span>L.</span>
                    <div>Seoul. South Korea</div>
                  </Box>
                  <Box className={"find-us"} sx={{ display: "flex", flexDirection: "row" }}>
                    <span>P.</span>
                    <div>+82(10)-2469-4444</div>
                  </Box>
                  <Box className={"find-us"} sx={{ display: "flex", flexDirection: "row" }}>
                    <span>D.</span>
                    <div>www.mashaqqat.com</div>
                  </Box>
                  <Box className={"find-us"} sx={{ display: "flex", flexDirection: "row" }}>
                    <span>H.</span>
                    <div>Visit 24 hours</div>
                  </Box>
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Stack>
        <Stack
          style={{ border: "1px solid #C5C8C9", width: "100%", opacity: "0.2" }}
          sx={{ mt: "80px" }}
        ></Stack>
        <Stack className={"copyright-txt"}>
          © Copyright Mashaqqat LLC, All rights reserved.
        </Stack>
      </Container>
    </Footers>
  );
}
