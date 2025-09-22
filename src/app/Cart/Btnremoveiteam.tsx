"use client"
import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import { removeitemfromcart } from './Cartaction'
import { toast } from 'sonner'
import { cartcont } from '../_Components/MysessionProvider/Cartcontext'

export default function Btnremoveiteam({id}:{id:string}) {

    const {updatecartcon}  = useContext(cartcont)

    async function Hanelremoveitem(){

     const del =  await removeitemfromcart(id)

     if(del ==null){
    toast.error("error ",{position: "top-right"})
    
}
else{
     toast.success("prodect remover",{position: "top-right"})
     updatecartcon(del)
}

    }


  return (
    <Button onClick={Hanelremoveitem} variant={'destructive'} className='cursor-pointer w-full'>remove</Button>
  )
}
