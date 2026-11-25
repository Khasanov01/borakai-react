import { useState } from "react"
import { CartItem } from "../../lib/types/common"


const useBasket=()=>{
    const cartJson: string | null=localStorage.getItem("cartData");
    const currentCart= cartJson ? JSON.parse(cartJson): [];
    const [cartItems, setCartItems]=useState<CartItem[]>(currentCart)

    const onAdd=(input: CartItem)=>{
       const exist: any = cartItems.find((item:CartItem)=> input.id === item.id)
       if(exist) {
        const cartUpdate =cartItems.map((item: CartItem)=>
            item.id === input.id ? {...exist, quantity : exist.quantity +1} : item
        )
        setCartItems(cartUpdate);
        localStorage.setItem("cartData", JSON.stringify(cartUpdate))
       
        } else{
        const cartUpdate = [...cartItems, {...input}];
        setCartItems(cartUpdate);
        localStorage.setItem("cartData", JSON.stringify(cartUpdate))
       }
    }

    const onRemove =(input: CartItem)=>{
      const exist: any = cartItems.find((item:CartItem)=> input.id === item.id)
      if(exist.quantity===1){
        const cartUpdate=cartItems.filter((item: CartItem)=> item.id !== input.id)
        setCartItems(cartUpdate);
        localStorage.setItem("cartData", JSON.stringify(cartUpdate))  
      } else{
        const cartUpdate=cartItems.map((item: CartItem)=> 
        item.id===input.id ? {...exist, quantity: exist.quantity -1} : item)
        
        setCartItems(cartUpdate);
        localStorage.setItem("cartData", JSON.stringify(cartUpdate))
      }
    }


    const onDelete=(input: CartItem)=>{
       const cartUpdate = cartItems.filter((item: CartItem)=> item.id !==input.id)
       setCartItems(cartUpdate);
       localStorage.setItem("cartData", JSON.stringify(cartUpdate))
    }

    const onDeleteAll=()=>{
       setCartItems([]);
       localStorage.removeItem("cartData");
    }

    return {
        cartItems,
        onAdd,
        onRemove,
        onDelete,
        onDeleteAll,
    }
}

export default useBasket;