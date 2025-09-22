import React from 'react'
import { Getwishlist } from '../_services/wishlist.server';

import { ProductType } from '../_interfaces/producttype';
import Btnaddtocart from '../_Components/Btnaddtocart/Btnaddtocart';
import Link from 'next/link';

import Btnremovefromwishlist from '../_Components/Btnremovefromwishlist/Btnremovefromwishlist';


export default async function page() {



    async function HandelGetwishlist() {
    
    
      const rec = await Getwishlist()
      return rec ;
    
      }
    
    const Allwishlist = await HandelGetwishlist()
    
    
    
    


  return (
    <div className='grid grid-cols-5 gap-4 p-4 h-screen ' >
        

 {

      Allwishlist.map((data : ProductType )=>(
        <div key={data.id}>
            <Link href={`/ProductDetail/${data.id}`}>
            <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-[0_4px_20px_rgba(34,197,94,0.6)] transition-shadow duration-300">
    <img
      src={data.imageCover}
      alt={data.title}
      className="w-full h-56 object-cover"
    />
    <div className="p-4">
      <p className="text-sm text-gray-500">{data.brand.name}</p>
      <h3 className="text-lg font-semibold text-gray-800">{data.title.split(" ",3).join(" ")}</h3>
      <div className="flex items-center justify-between mt-2">
        <span className="text-green-600 font-bold">${data.price}</span>
        <span className="text-yellow-500">⭐ {data.ratingsAverage}</span>
        
            
      </div>
      
    </div>
  </div>
</Link>
<Btnaddtocart id={data.id} />
<Btnremovefromwishlist id={data.id} />
        </div>
      ))
    }

        

    </div>
  )
}









