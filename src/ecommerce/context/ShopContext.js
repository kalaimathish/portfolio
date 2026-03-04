import React, { createContext, useState } from 'react'
import '../context/ShopContext.css'
import all_product from '../components/Assets/all_product'

 export const ShopContext = createContext(null);
 const getdefaultCart=()=>{
      let cart={};
      for(let index=0;index < all_product.length+1;index++){
        cart[index]=0;
      }
      return cart; 
          }
   
 const ShopContextProvider=(props)=>{
  const[cartItems,setCartItems]=useState(getdefaultCart());
  
    const addToCart =(itemId)=>{
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    }
    const removeFromCart =(itemId)=>{
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }
    const geTotalCartAmount=()=>{
      let totalAmount=0;
      for(const item in cartItems)
        {
        if(cartItems[item]>0)
        {
          let itemInfo=all_product.find((product)=>product.id===Number(item))
          totalAmount+= itemInfo.new_price*cartItems[item];
        
        }  
      }
      return totalAmount;
    }
    const geTotalCartItems = ()=>{
      let totalItem=0;
      for(const item in cartItems)
        {
        if(cartItems[item]>0)
        {
          totalItem+= cartItems[item];
        
        }  

    }
    return totalItem;
  }
    const contextValue={geTotalCartItems,geTotalCartAmount,all_product,cartItems,addToCart,removeFromCart};
return (
    <div>
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    </div>
  )
}
export default ShopContextProvider;

