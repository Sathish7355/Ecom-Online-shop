import React, { useContext } from 'react'
import "./productd.css"
import star_icon from "../asset/star_icon.png"
import star_dull_icon from "../asset/star_dull_icon.png"
import { ShopContext } from '../../context/ShopContext'
export const ProductDispaly = (props) => {

  const {addTocart}=useContext(ShopContext)
    const {product}=props
  return (
    <div className='ProductDispaly'>
        <div className='productdisplay-left'>
            <div className='productdisplay-img-list'>
                <img src={product.image} alt=""/>
                <img src={product.image} alt=""/>
                <img src={product.image} alt=""/>
                <img src={product.image} alt=""/>
            </div>
           <div className='productdisplay-img'>
            <img  className="productdisplay-main-img" src={product.image}  alt=""/>
           </div>
        </div>
        <div className='productdisplay-right'>
            <h1>{product.name}</h1>
            <div className='productdisplay-right-stars'>
                <img src={star_icon} alt=""/>
                <img src={star_icon} alt=""/>
                <img src={star_icon} alt=""/>
                <img src={star_icon} alt=""/>
                <img src={star_dull_icon} alt=""/>
                <p>(100)</p>
            </div>
            <div className='productdisplay-right-prices'>
                <div className='productdisplay-right-price-olds'>${product.old_price}</div>
                      <div className='productdisplay-right-price-new'>${product.new_price}</div>

            </div>
                    
                <div className='productdisplay-right-discription'>
                     Effective product descriptions can help viewers generate clear mental images of products, short sleves,was undershirt it was qulity
                      </div>
                      <div className='productdisplay-right-size'>
                        <h1>Select Size</h1>
                        <div className='productdisplay-right-sizes'>
                            <div>S</div>
                            <div>M</div>
                            <div>L</div>
                            <div>XL</div>
                            <div>XLL</div>
                        </div>
                      </div>
                      <button onClick={() => addTocart(product.id)}>Add to Cart</button>

                        <p className='productdisplay-right-category'><span>Category :</span> Women,T-shirt, Crop Top</p>
                        <p className='productdisplay-right-category'><span>Tags:</span> Modern, Latest</p>


                        </div>
                       </div>
                     

       
  )
}
