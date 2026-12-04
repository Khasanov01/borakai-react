import React, {createContext, ReactNode, useState} from "react";
import useBasket from "../hooks/useBasket";
import { GlobalType } from "../../lib/types/global";
import { Member } from "../../lib/types/member";
import Cookies from "universal-cookie"

export const GlobalContext=createContext<GlobalType | undefined>(undefined);

const ContextProvider: React.FC<{children: ReactNode}>=({children})=>{
    const brand: string="Borakai";

    const [signupOpen, setSignupOpen]=useState<boolean>(false);
    const [loginOpen, setLoginOpen]=useState<boolean>(false);
    const [anchor, setAnchor]=useState<HTMLElement | null>(null);
   
    const cookies= new Cookies()
    if(!cookies.get("accessJWT")) localStorage.removeItem("memberData")
    const [authMember, setAuthMember]=useState<Member | null>(
      localStorage.getItem("memberData") 
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null
    ) 

    const [orderBuilder, setOrderBuilder]=useState<Date>(new Date())

    return ( 
      <GlobalContext.Provider value={{ 
        brand: brand,
        basket: useBasket(),
        loginOpen,
        setLoginOpen,
        signupOpen,
        setSignupOpen,
        anchor,
        setAnchor,
        authMember,
        setAuthMember,
        orderBuilder,
        setOrderBuilder,
      }}>
        {children}
      </GlobalContext.Provider>
    );
}

export default ContextProvider;