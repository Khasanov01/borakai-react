import React, {createContext, ReactNode} from "react";
import useBasket from "../hooks/useBasket";

interface GlobalType{
    brand: string;
    basket: any;
}
export const GlobalContext=createContext<GlobalType | undefined>(undefined);

const ContextProvider: React.FC<{children: ReactNode}>=({children})=>{
    const brand: string="Borakai";

    return ( 
      <GlobalContext.Provider value={{ brand: brand, basket: useBasket() }}>
        {children}
      </GlobalContext.Provider>
    );
}

export default ContextProvider;