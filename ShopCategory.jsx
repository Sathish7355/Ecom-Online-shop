import React, { useContext } from 'react'
import "./shopCatagory.css"
import dropdown_icon from '../pages/dropdown_icon.png'
import { ShopContext } from '../context/ShopContext'
import { Item } from '../components/Item/Item'

 const ShopCategory = (props) => {
    const {all_product}=useContext(ShopContext)
  return (
    <div className='shop-catagorey'>
        <img className='shopcatagorey-banner' src={props.banner} alt=""/>
        <div className='shopcatagorey-indexshort'>
          <p>
            <span>Showing 1-12</span> out of 36 products
          </p>
          <div className='shopcatagorey-short'>
            sort by <img src={dropdown_icon} alt=""/>
        </div>
        </div>
        <div className='shopcatagorey-products'>
          {all_product.map((item,i)=>{
            if(props.category===item.category){
               return<Item key={i}id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            }
            else{
              return null
            }
            })}

        </div>
        <div className='shopcatagorey-loadmore'>
            Exploremore
        </div>

    </div>
  )
}

export default ShopCategory;