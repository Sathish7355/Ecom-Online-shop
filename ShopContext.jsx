import React, { createContext, useState } from 'react';
import all_product from '../components/asset/all_product';

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length + 1; index++) {
    cart[index] = 0;
  }
  return cart;
}

const ShopContextProvider = (props) => {
  const [cartItems, setCartitems] = useState(getDefaultCart());

  const addTocart = (itemID) => {
    setCartitems((prev) => ({ ...prev, [itemID]: prev[itemID] + 1 }));
  };
  const getTotalCartAmount=()=>{
    let totalAmount=0;
    for(const item in cartItems)
    {
      if(cartItems[item]>0)
      {
        let iteminfo=all_product.find((product)=> product.id===Number(item))
         totalAmount += iteminfo.new_price*cartItems[item]
        
      }
     
    }
    return totalAmount;
  }
      const getTotalCartItems=()=>{
          let totalItem=0
          for(const item in cartItems)
          {
            if(cartItems[item]>0)
            {
              totalItem += cartItems[item]
            }
          }
          return totalItem
      }
  
      const removeFromcart = (itemID) => {
    setCartitems((prev) => ({ ...prev, [itemID]: prev[itemID] - 1 }));
  };


  const contextvalue = { getTotalCartItems,getTotalCartAmount, all_product, cartItems, addTocart, removeFromcart };

  return (
    <ShopContext.Provider value={contextvalue}>
      {props.children}
    </ShopContext.Provider>
  );
}

export default ShopContextProvider;
