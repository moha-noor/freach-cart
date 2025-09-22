import { CategoryType } from '@/app/_interfaces/producttype';

import React from 'react'
import SwiperComponentcat from '../SwiperComponentcat/SwiperComponentcat';
import { GetAllCategories } from '@/app/_services/servicrs';

export default async function CategoriesSwiper()
 {









 
 const  AllCategories = await GetAllCategories()


if(AllCategories == null ) {
    return;
}



  return (
    <div>

        <SwiperComponentcat sliderPerView={7} categories={AllCategories} />

    </div>
  )
}
