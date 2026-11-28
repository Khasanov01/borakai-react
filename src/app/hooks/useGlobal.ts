import { useContext } from "react"
import { GlobalContext } from "../context/ContextProvider"



export const useGlobal=()=>{
    const context=useContext(GlobalContext);
    if(context===undefined) throw new Error("useGlobal within Provider")
    return context;
}