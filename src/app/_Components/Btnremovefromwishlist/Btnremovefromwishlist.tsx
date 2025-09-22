 "use client"

import { removeitemfromwishlist } from '@/app/wishlist/wishlistaction'
import { Button } from '@/components/ui/button'
 import React, { useContext } from 'react'
import { toast } from 'sonner'


export default function Btnremovefromwishlist( {id} : {id : string}) {





 async function handleRemovefromwishlist(){

     const del =  await removeitemfromwishlist(id)

     if(del ==null){
    toast.error("error ",{position: "top-right"})
    
}
else{
     toast.success("prodect remover",{position: "top-right"})
    
}

    }







  return (
    <Button variant={'destructive'} onClick={handleRemovefromwishlist} className='cursor-pointer w-full mt-0.5'>remove from wishlist</Button>
  )
}
 









