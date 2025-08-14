import React from 'react'
import { Hero } from '../components/Hero/Hero'
import { Pouplar } from '../components/Pouplar/Pouplar'
import { Offer } from '../components/Offers/Offer'
import { NewCollections } from '../components/NewCollections/NewCollections'
import { NewsLetter } from '../components/NewsLetter/NewsLetter'




export const Shop = () => {
  return (
    <div>
      <Hero/>
      <Pouplar/>
      <Offer/>
      <NewCollections/>
      <NewsLetter/>
     
     
    </div>
 )
}
