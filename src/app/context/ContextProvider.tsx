import React, {createContext, ReactNode, useState} from "react";
import useBasket from "../hooks/useBasket";
import { GlobalType } from "../../lib/types/global";


export const GlobalContext=createContext<GlobalType | undefined>(undefined);

const ContextProvider: React.FC<{children: ReactNode}>=({children})=>{
    const brand: string="Borakai";

    const [signupOpen, setSignupOpen]=useState<boolean>(false);
    const [loginOpen, setLoginOpen]=useState<boolean>(false);
    const [anchor, setAnchor]=useState<HTMLElement | null>(null);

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
      }}>
        {children}
      </GlobalContext.Provider>
    );
}

export default ContextProvider;