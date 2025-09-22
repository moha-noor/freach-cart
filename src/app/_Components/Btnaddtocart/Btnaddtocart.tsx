"use client" 


import Addtocart from '@/app/Cart/Cartaction';
import { Button } from '@/components/ui/button'
import { useContext } from 'react';
import { toast } from 'sonner';
import { cartcont } from '../MysessionProvider/Cartcontext';


export default function Btnaddtocart({id}: {id : string}) {

    
 const {updatecartcon} = useContext(cartcont)

async function handleAddToCart() {

console.log("Add to cart clicked");

   const isadd  =   await Addtocart(id)


if(isadd){
    toast.success("prodect added",{position: "top-right"})
    updatecartcon(isadd)
}
else{
     toast.success("error in add prodect",{position: "top-right"})
}

}






  return (
    <div><Button onClick={handleAddToCart} className='cursor-pointer w-full'>Add to Cart</Button></div>
  )
}
