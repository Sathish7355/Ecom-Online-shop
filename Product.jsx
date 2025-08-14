import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useParams } from 'react-router-dom'
import { Breadcrums } from '../components/Breadcrums/Breadcrums'
import { ProductDispaly } from '../components/Productdisplay/ProductDispaly'
import { Description } from '../components/DescriptionBox/Description'
import { RelatedProducts } from '../components/RelatedProducts/RelatedProducts'



export const Product = () => {
  const {all_product}=useContext(ShopContext)
  const {productId}= useParams()
  const product= all_product.find((e)=>e.id===Number(productId))
  return (
    <div>
      <Breadcrums product={product}/>
      <ProductDispaly product={product}/>
      <Description/>
     <RelatedProducts/>
    
    </div>
  )
}

