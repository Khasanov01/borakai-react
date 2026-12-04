import { Modal, Fade, Fab, Stack, TextField, Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Login as LoginIcon } from "@mui/icons-material";
import { useGlobal } from "../../hooks/useGlobal";
import { useState } from "react";
import { T } from "../../../lib/types/common";
import { DETAIL } from "../../../lib/config";
import { LoginInput, SignupInput } from "../../../lib/types/member";
import MemberService from "../../screens/services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

const ModalImg = styled("img")({
  width: "62%",
  height: "100%",
  borderRadius: "10px",
  background: "#000",
  marginTop: "9px",
  marginLeft: "10px",
});

export default function AuthenticationModal() {
  const { loginOpen, signupOpen, setSignupOpen, setLoginOpen, setAuthMember } = useGlobal();
  const [memberNick, setMemberNick]=useState<string>("");
  const [memberPhone, setMemberPhone]=useState<string>("")
  const [memberPassword, setMemberPassword]=useState<string>("");

  /* HANDLERS */
  const handleUsername=(e: T)=>{
    setMemberNick(e.target.value);
  }

  const handlePassword=(e: T)=>{
    setMemberPassword(e.target.value);
  }

  const handlePhone=(e: T)=>{
    setMemberPhone(e.target.value);
  }

  const handlePasswordKeyDown=async (e: T)=>{
    if(e.key==="Enter" && signupOpen){
      await handleSignupRequest();
    }else if(e.key==="Enter" && loginOpen){
      await handleLoginRequest();
    }
  }

  const handleSignupRequest=async()=>{
    try{
      const isValid=
        memberNick!=="" && memberPassword !=="" && memberPhone!=="";
        
      if(!isValid) throw new Error(DETAIL.INVALID_REQUEST)
      
      const signupInput: SignupInput={
        member_nick: memberNick,
        member_phone: memberPhone,
        member_password: memberPassword,
      }
      const member= new MemberService();
      const result = await member.signup(signupInput)
      
      setAuthMember(result)
      localStorage.setItem("memberData", JSON.stringify(result))

      setSignupOpen(false)
    }catch(err){
      setSignupOpen(false)
      sweetErrorHandling(err);
    }
  }

  const handleLoginRequest=async()=>{
    try{
      const isFulfill=memberNick!=="" && memberPassword!=="";
      if(!isFulfill) throw new Error(DETAIL.INVALID_REQUEST);

      const loginInput: LoginInput={
        member_nick: memberNick,
        member_password: memberPassword,
      };

      const member= new MemberService();
      const result= await member.login(loginInput);
      
      setAuthMember(result)
      localStorage.setItem("memberData", JSON.stringify(result))

      setLoginOpen(false);
    } catch(err){
      setLoginOpen(false);
      sweetErrorHandling(err);
    }
  }

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        closeAfterTransition
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={signupOpen}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 800,
              bgcolor: "background.paper",
              border: "2px solid #000",
              boxShadow: 24,
              p: 2,
            }}
          >
            <Stack direction="row">
              <ModalImg src="/img/auth.webp" alt="camera" />
              <Stack sx={{ marginLeft: "69px", alignItems: "center" }}>
                <h2>Signup Form</h2>
                <TextField
                  sx={{ marginTop: "7px" }}
                  id="outlined-basic"
                  label="username"
                  variant="outlined"
                  onChange={handleUsername}
                />
                <TextField
                  sx={{ my: "17px" }}
                  id="outlined-basic"
                  label="phone number"
                  variant="outlined"
                  onChange={handlePhone}
                />
                <TextField
                  id="outlined-basic"
                  label="password"
                  variant="outlined"
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                />
                <Fab
                  sx={{ marginTop: "30px", width: "120px" }}
                  variant="extended"
                  color="primary"
                  onClick={handleSignupRequest}
                >
                  <LoginIcon sx={{ mr: 1 }} />
                  Signup
                </Fab>
              </Stack>
            </Stack>
          </Box>
        </Fade>
      </Modal>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        closeAfterTransition
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={loginOpen}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 700,
              bgcolor: "background.paper",
              border: "2px solid #000",
              boxShadow: 24,
              p: 2,
            }}
          >
            <Stack direction="row">
              <ModalImg src="/img/auth.webp" alt="camera" />
              <Stack
                sx={{
                  marginLeft: "65px",
                  marginTop: "25px",
                  alignItems: "center",
                }}
              >
                <h2>Login Form</h2>
                <TextField
                  id="outlined-basic"
                  label="username"
                  variant="outlined"
                  sx={{ my: "10px" }}
                  onChange={handleUsername}
                />
                <TextField
                  id="outlined-basic"
                  label="password"
                  variant="outlined"
                  type="password"
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                />
                <Fab
                  sx={{ marginTop: "27px", width: "120px" }}
                  variant="extended"
                  color="primary"
                  onClick={handleLoginRequest}
                >
                  <LoginIcon sx={{ mr: 1 }} />
                  Login
                </Fab>
              </Stack>
            </Stack>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
