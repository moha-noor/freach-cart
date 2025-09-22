import React from 'react'
import Categoriecart from '../_Components/Categoriecart/Categoriecart';
import { GetAllCategories } from '@/app/_services/servicrs';

export default async function page() {



 const AllCategories = await GetAllCategories();

return(
<>

  <div className='grid grid-cols-5 gap-4 p-4 '>
   
    {
      AllCategories?.map((cat)=>(
        <Categoriecart key={cat._id} cat ={cat} />
      ))
    }
  </div>
  </>
)

}
