import { Box, Container, Stack } from "@mui/material";
import {
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  Telegram as TelegramIcon,
  YouTube as YouTubeIcon,
} from "@mui/icons-material";
import { Settings } from "./Settings";
import "../../../css/user.css";
import { useHistory } from "react-router-dom";
import { useGlobal } from "../../hooks/useGlobal";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";

export default function UserPage() {
  const {authMember}=useGlobal()
  const history=useHistory()

  if(!authMember) history.push("/")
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
                    src={authMember?.member_image 
                          ? `${serverApi}/${authMember.member_image}` 
                          : "/icons/default-user.svg"}
                    className={"order-user-avatar"}
                    alt=""
                  />
                  <div className={"order-user-icon-box"}>
                    <img src={authMember?.member_type === MemberType.RESTAURANT ? "/icons/restaurant.svg" : "/icons/user-badge.svg"} 
                      alt="" />
                  </div>
                </div>
                <span className={"order-user-name"}>{authMember?.member_nick}</span>
                <span className={"order-user-prof"}>{authMember?.member_type}</span>
                <span className={"order-user-prof"}>{authMember?.member_address ?? "no address"}</span>
              </Box>
              <Box className={"user-media-box"}>
                <FacebookIcon />
                <InstagramIcon />
                <TelegramIcon />
                <YouTubeIcon />
              </Box>
              <p className={"user-desc"}>{authMember?.member_desc ?? "no description"}</p>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}