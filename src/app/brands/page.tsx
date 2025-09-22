import React from 'react'
import { Getbrands } from '../_services/servicrs';
import Brandscart from '../_Components/Brandscart/Brandscart';

export default async function page() {



const AllBrands = await Getbrands();



  return (
    <>
      <div className='grid grid-cols-5 gap-4 p-4 '>
       
        {
          AllBrands?.map((brand)=>(
            <Brandscart key={brand._id} brand ={brand} />
          ))
        }
      </div></>
  )
}
