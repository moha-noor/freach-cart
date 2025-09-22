import { brandtype } from '@/app/_interfaces/producttype'
import React from 'react'

export default function Brandscart({brand} :{brand : brandtype} ){




  return (
    <>
    <div className='text-center border shadow-[0_4px_20px_rgba(34,197,94,0.6)] border-green-500'>
    <div key={brand._id}>
        <img className='w-[18.75rem] h-[18.75rem]' src={brand.image} alt={brand.name} />
    </div>
    
    <h1>{brand.name}</h1>
    
    
    
    </div>
    
    </>
  )
}
