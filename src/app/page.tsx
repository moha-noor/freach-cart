import React, { lazy, Suspense } from 'react'



import ProductcardD from './_Components/ProductcardD/ProductcardD';
import SwiperComponent from './_Components/SwiperComponent/SwiperComponent';

import img1 from '@img/slider-image-1.jpeg'
import img2 from '@img/slider-image-2.jpeg'
import img3 from '@img/slider-image-3.jpeg'
import img4 from '@img/slider-2.jpeg'
import imgblog1 from '@img/blog-img-1.jpeg'
import imgblog2 from '@img/blog-img-2.jpeg'
import Image from 'next/image';
 const    CategoriesSwiper    =  lazy( () => import('./_Components/CategoriesSwiper/CategoriesSwiper'))   ;
import { GetAllProducts } from './_services/servicrs';

export default async function page() {



 const AllProducts = await GetAllProducts();

return(
<>



<div className=' px-10 flex '>
   <SwiperComponent listOfImages={[img1.src, img2.src, img3.src, img4.src]} />

   <div className='w-1/4'>
    <Image width={400} height={250} className='w-full h-[250px]' src={imgblog1.src} alt="Blog Image 1" />
    <Image width={400} height={250} className='w-full h-[250px]' src={imgblog2.src} alt="Blog Image 2" />
   </div>
</div>

   
   


<Suspense   fallback={<div>Loading...</div>} >
   <CategoriesSwiper />
</Suspense>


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
  

