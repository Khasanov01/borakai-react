import { Box } from "@mui/material";
import { CloudDownload as CloudDownloadIcon } from "@mui/icons-material";
import Button from "@mui/material/Button";

export function Settings() {
  return (
    <Box className={"settings"}>
      <Box className={"member-media-frame"}>
        <img src={"/icons/default-user.svg"} className={"mb-image"} alt="" />
        <div className={"media-change-box"}>
          <span>Upload image</span>
          <p>JPG, JPEG, PNG formats only!</p>
          <div className={"up-del-box"}>
            <Button component="label">
              <CloudDownloadIcon />
              <input type="file" hidden />
            </Button>
          </div>
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"long-input"}>
          <label className={"spec-label"}>Username</label>
          <input
            className={"spec-input mb-nick"}
            type="text"
            placeholder={"member nick"}
            value={"Martin"}
            name="member_nick"
          />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"short-input"}>
          <label className={"spec-label"}>Phone</label>
          <input
            className={"spec-input mb-phone"}
            type="text"
            placeholder={"no phone"}
            value={"+82(10) 2469 4424"}
            name="member_phone"
          />
        </div>
        <div className={"short-input"}>
          <label className={"spec-label"}>Address</label>
          <input
            className={"spec-input  mb-address"}
            type="text"
            placeholder={"no address"}
            value={"South Korea, Busan"}
            name="member_address"
          />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"long-input"}>
          <label className={"spec-label"}>Description</label>
          <textarea
            className={"spec-textarea mb-description"}
            placeholder={"no description"}
            value={"no description"}
            name="member_desc"
          />
        </div>
      </Box>
      <Box className={"save-box"}>
        <Button variant={"contained"}>Save</Button>
      </Box>
    </Box>
  );
}
