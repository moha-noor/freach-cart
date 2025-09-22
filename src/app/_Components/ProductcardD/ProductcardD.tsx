import React from 'react'
 import {ProductType} from '@/app/_interfaces/producttype'
import Link from 'next/link'
import Btnaddtocart from '../Btnaddtocart/Btnaddtocart'
import Iconaddtowishlist from '../Iconaddtowishlist/Iconaddtowishlist'


export default function ProductcardD( {product} : { product : ProductType}) {
  return (
    
<div className='to-blue-400' key={product.id}>
    <Link  href={`/ProductDetail/${product.id}`} >

{/*     
          <img src={product.imageCover} alt={product.title} />
          <h2 >{product.title.split(" ",3).join(" ")}</h2>
          <p>Price: ${product.price}</p> */}
        
    





  <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-[0_4px_20px_rgba(34,197,94,0.6)] transition-shadow duration-300">
    <img
      src={product.imageCover}
      alt={product.title}
      className="w-full h-56 object-cover"
    />
    <div className="p-4">
      <p className="text-sm text-gray-500">{product.brand.name}</p>
      <h3 className="text-lg font-semibold text-gray-800">{product.title.split(" ",3).join(" ")}</h3>
      <div className="flex items-center justify-between mt-2">
        <span className="text-green-600 font-bold">${product.price}</span>
        <span className="text-yellow-500">⭐ {product.ratingsAverage}</span>
      </div>
    </div>
  </div>









    
    </Link>
    <Btnaddtocart id={product.id} />
    <Iconaddtowishlist id={product.id} />
</div>
  )
}
