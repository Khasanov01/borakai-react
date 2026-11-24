import { useEffect, useState } from "react"
import { CartItem } from "../../lib/types/common"


const useBasket=()=>{
    const [cartItems, setCartItems]=useState<CartItem[]>([])
    useEffect(()=>{
       const data: CartItem[]=[];
       setCartItems(data)
    }, []);

    const onDeleteAll=()=>{
       setCartItems([]);
    }

    return {
        cartItems,
        onDeleteAll,
    }
}

export default useBasket;