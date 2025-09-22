
import Btnaddtocart from '@/app/_Components/Btnaddtocart/Btnaddtocart';
import { ProductDetailstype, ProductType } from '@/app/_interfaces/producttype'
import { GetspecificProduct } from '@/app/_services/servicrs';
import { Button } from '@/components/ui/button';
import React from 'react'




export default async function ProductDetails( props :ProductDetailstype  ) {





const prodectdeti =  await GetspecificProduct(props.params.id);







if (!prodectdeti) {
  return null;
}



  return (
    <div key={prodectdeti?.id} >
  <div className="
     mx-auto  transition-all duration-300
    flex
  ">
    <div className='mt-2'>

      <img
      className="w-[400px]  object-cover"
      src={prodectdeti.imageCover}
      alt={prodectdeti.title}
    />
    </div>
    <div className="p-4">
      <h5 className="text-sm text-gray-500">{prodectdeti.brand.name}</h5>
      <h3 className="text-lg font-semibold">{prodectdeti.title}</h3>
      <p className="text-green-600 font-bold">${prodectdeti.price}</p>
      <div className="flex items-center mt-2">
        <span className="text-yellow-400">★</span>
        <span className="ml-1">{prodectdeti.ratingsAverage}</span>
      </div>
    </div>
  </div>


    </div>

  )
}
