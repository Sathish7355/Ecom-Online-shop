import React from 'react'
import "../DescriptionBox/description.css";

export const Description = () => {
  return (
    <div className='descriptionbox'>
        <div className='descriptionbox-navigator'>
            <div className='descriptionbox-nav-box'>Description</div>
            <div className='descriptionbox-nav-box fade'>Review (100)</div>
            </div>   
            <div className='descriptionbox-description'>
                <p>Improve credibility and trust by directly integrating snippets of customer reviews or social media mentions into your clothing store product descriptions</p>
                 <p> By using language that entices the senses, customers can immerse themselves in what life would be like with that product. For avid gym goers, Gym Shark’s buttery soft sports leggings will make all the difference to their workout. Likewise, for customers looking for shoes to wear to work, knowing what the material is made of is essential when considering durability and suitability for a day spent on their feet. </p>
            </div>
    </div>
  )
}
