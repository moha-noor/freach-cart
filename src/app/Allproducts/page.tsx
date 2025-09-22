import React from 'react'
import ProductcardD from '../_Components/ProductcardD/ProductcardD';
import { GetAllProducts } from '@/app/_services/servicrs';

export default async function page() {



 const AllProducts = await GetAllProducts();

return(
<>

  <div className='grid grid-cols-5 gap-4 p-4 '>
   
    {
      AllProducts?.map((product)=>(
        <ProductcardD key={product.id} product ={product} />
      ))
    }
  </div>
  </>
)

}
