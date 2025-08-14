import React from 'react'
import "./Offer.css"
import exclusive_image from "../asset/exclusive_image.png"

export const Offer = () => {
  return (
    <div className='offer'>
        <div className='offer-left'>
        <h1>Exclusive</h1>
        <h2>only offer foryou</h2>
        <p>only on best selllers product</p>
        <button>check now</button>
        </div>
        <div className='offer-right'>
            <img src={exclusive_image } alt=""/>
        </div>
        </div>
    
  )
}
