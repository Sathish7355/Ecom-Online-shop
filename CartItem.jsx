import React, { useContext } from 'react';
import "./cartItem.css";
import remove_icon from "../asset/cart_cross_icon.png";
import { ShopContext } from '../../context/ShopContext';

export const CartItem = () => {
  const {getTotalCartAmount,all_product, cartItems, removeFromcart } = useContext(ShopContext);

  return (
    <div className='cartitem'>
      <div className='cartitem-format-main'>
        <p>Products</p>
        <p>Title</p> 
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_product.map((e) => {
  if (cartItems && cartItems[e.id] > 0) {
    return (
      <div key={e.id}>
        <div className='cartitem-format cartitem-format-main'>
          <img src={e.image} alt="" className='carticon-product-icon' />
          <p>{e.name}</p>
          <p>${e.new_price}</p>
          <button className='cartitem-quantity'>{cartItems[e.id]}</button>
          <p>${e.new_price * cartItems[e.id]}</p>
          <img src={remove_icon} onClick={() => removeFromcart(e.id)} alt="Remove" className='cartitem-remove-icon'/>
        </div>
        <hr />
      </div>
    );
  }
  return null;
})}
<div className='cartitem-dwon'>
  <div className='cartitem-total'>
    <h2>cart totals</h2>
    <div>
      <div className='cartitem-total-item'>
        <p>Subtotal</p>
        <p>${getTotalCartAmount()}</p>
      </div>
      <hr/>
      <div className='cartitem-total-item'>
        <p>Shipping Fee</p>
        <p>Free</p>
      </div>
      <hr/>
      <div className='cartitem-total-item'>
        <h4>Total</h4>
        <h3>${getTotalCartAmount()}</h3>
      </div>
    </div>
    <button>PROCEED TO CHECKOUT</button>
  </div>
  <div className='cartitem-prmocode'>
       <p>If you have a promo code,Ente it here</p>
       <div className='cartitem-promobox'>
        <input type ="text" placeholder=' enter promocode'/>
        <button>Submit</button>
       </div>
  </div>
</div>

    </div>
  );
}
