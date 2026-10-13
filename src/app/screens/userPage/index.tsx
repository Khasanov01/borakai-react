import { Box, Container, Stack } from "@mui/material";
import {
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  Telegram as TelegramIcon,
  YouTube as YouTubeIcon,
} from "@mui/icons-material";
import { Settings } from "./Settings";
import "../../../css/user.css";

export default function UserPage() {
  return (
    <div className={"user-page"}>
      <Container>
        <Stack className={"my-page-frame"}>
          <Stack className={"my-page-left"}>
            <Box display={"flex"} flexDirection={"column"}>
              <Box className={"menu-name"}>Modify Member Details</Box>
              <Box className={"menu-content"}>
                <Settings />
              </Box>
            </Box>
          </Stack>

          <Stack className={"my-page-right"}>
            <Box className={"order-info-box"}>
              <Box
                display={"flex"}
                flexDirection={"column"}
                alignItems={"center"}
              >
                <div className={"order-user-img"}>
                  <img
                    src={"/icons/default-user.svg"}
                    className={"order-user-avatar"}
                    alt=""
                  />
                  <div className={"order-user-icon-box"}>
                    <img src={"/icons/user-badge.svg"} alt="" />
                  </div>
                </div>
                <span className={"order-user-name"}>Martin</span>
                <span className={"order-user-prof"}>User</span>
                <span className={"order-user-prof"}>South Korea, Busan</span>
              </Box>
              <Box className={"user-media-box"}>
                <FacebookIcon />
                <InstagramIcon />
                <TelegramIcon />
                <YouTubeIcon />
              </Box>
              <p className={"user-desc"}>no description</p>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}