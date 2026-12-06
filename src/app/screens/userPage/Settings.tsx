import { Box } from "@mui/material";
import { CloudDownload as CloudDownloadIcon } from "@mui/icons-material";
import Button from "@mui/material/Button";
import { useGlobal } from "../../hooks/useGlobal";
import { useState } from "react";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { DETAIL, serverApi } from "../../../lib/config";
import MemberService from "../services/MemberService";

export function Settings() {
  const {authMember, setAuthMember}=useGlobal()
  
  const [imagePath, setImagePath]=useState<string>(
    authMember?.member_image 
      ? `${serverApi}/${authMember.member_image}` 
      : "/icons/default-user.svg"
  )
  
  const [memberUpdate,  setMemberUpdate]=useState<MemberUpdateInput>({
    member_nick: authMember?.member_nick as string,
    member_phone: authMember?.member_phone as string,
    member_address: authMember?.member_address ?? "",
    member_desc: authMember?.member_desc ?? "",
    image: undefined,
  })

  /* HANDLERS */
  const memberNickHandler=(e: T)=>{
    memberUpdate.member_nick=e.target.value;
    setMemberUpdate({...memberUpdate})
  }

  const memberPhoneHandler=(e: T)=>{
    memberUpdate.member_phone=e.target.value;
    setMemberUpdate({...memberUpdate})
  }

  const memberAddressHandler=(e: T)=>{
    memberUpdate.member_address=e.target.value;
    setMemberUpdate({...memberUpdate})
  }

  const memberDescriptionHandler=(e: T)=>{
    memberUpdate.member_desc=e.target.value;
    setMemberUpdate({...memberUpdate})
  }

  const imagePreviewHandler=(e: T)=>{
    const file: File=e.target.files[0]
    const fileType=file.type;
    const validateImageTypes=["image/jpg", "image/jpeg", "image/png"]

    if(!validateImageTypes.includes(fileType)) {
      const mimeTypeError=new Error(DETAIL.UNALLOWED_MIME_TYPES)
      sweetErrorHandling(mimeTypeError)
    } else if(file){
      memberUpdate.image=file;
      setMemberUpdate({...memberUpdate})
      setImagePath(URL.createObjectURL(file))
    }
  }

  const submitButtonHandler=async()=>{
    try{
      if(!authMember) throw new Error(DETAIL.NOT_AUTHENTICATED)
      if(
        memberUpdate.member_nick==="" ||
        memberUpdate.member_phone==="" ||
        memberUpdate.member_address==="" ||
        memberUpdate.member_desc===""
      ){
        throw new Error(DETAIL.INVALID_REQUEST)
      }

      const member=new MemberService()
      const result=await member.updateMember(memberUpdate);
    
      setAuthMember(result);
      localStorage.setItem("memberData", JSON.stringify(result))
    
      await sweetTopSmallSuccessAlert("Modified Successfully!",  700)
    }catch(err){
      console.log("submitButtonHandler", err)
      sweetErrorHandling(err)
    }
  }
  
  return (
    <Box className={"settings"}>
      <Box className={"member-media-frame"}>
        <img src={imagePath} className={"mb-image"} alt="" />
        <div className={"media-change-box"}>
          <span>Upload image</span>
          <p>JPG, JPEG, PNG formats only!</p>
          <div className={"up-del-box"}>
            <Button component="label" onChange={imagePreviewHandler}>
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
            placeholder={authMember?.member_nick}
            value={memberUpdate.member_nick}
            name="member_nick"
            onChange={memberNickHandler}
          />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"short-input"}>
          <label className={"spec-label"}>Phone</label>
          <input
            className={"spec-input mb-phone"}
            type="text"
            placeholder={authMember?.member_phone}
            value={memberUpdate.member_phone}
            name="member_phone"
            onChange={memberPhoneHandler}
          />
        </div>
        <div className={"short-input"}>
          <label className={"spec-label"}>Address</label>
          <input
            className={"spec-input  mb-address"}
            type="text"
            placeholder={authMember?.member_address ?? "no address"}
            value={memberUpdate.member_address}
            name="member_address"
            onChange={memberAddressHandler}
          />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"long-input"}>
          <label className={"spec-label"}>Description</label>
          <textarea
            className={"spec-textarea mb-description"}
            placeholder={authMember?.member_desc ?? "no description"}
            value={memberUpdate.member_desc}
            name="member_desc"
            onChange={memberDescriptionHandler}
          />
        </div>
      </Box>
      <Box className={"save-box"}>
        <Button variant={"contained"} 
          onClick={submitButtonHandler}
        >
          Save
        </Button>
      </Box>
    </Box>
  );
}
