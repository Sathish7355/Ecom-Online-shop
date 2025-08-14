import React from 'react'
import "./Pouplar.css"
import data_product from "../asset/data"
import { Item } from "../Item/Item";

export const Pouplar = () => {
  return (
    <div className='pouplar'>
        <h1>pouplar in women</h1>
        <hr/>
        <div className='pouplar-item'>
            {data_product.map((item,i)=>{
               return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            })
        }
        </div>
    </div>
  )
}
