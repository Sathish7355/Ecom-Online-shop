import React from 'react'
import "../Breadcrums/breadcrm.css"
import arrow_icon from "../asset/breadcrum_arrow.png"

export const Breadcrums = (props) => {
  const {product}=props;
  return (
    <div className='Breadcrums'>
      HOME <img src={arrow_icon} alt=""/> SHOP <img src={arrow_icon} alt=""/> {product.category} <img src={arrow_icon} alt=""/> {product.name}
      </div>
  )
}


