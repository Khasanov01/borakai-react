import React, {createContext, ReactNode} from "react";

interface GlobalType{
    brand: string;
}
export const GlobalContext=createContext<GlobalType | undefined>(undefined);

const ContextProvider: React.FC<{children: ReactNode}>=({children})=>{
    const brand: string="Borakai";

    return ( 
      <GlobalContext.Provider value={{ brand: brand }}>
        {children}
      </GlobalContext.Provider>
    );
}

export default ContextProvider;