"use client"
import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import { changecount } from './Cartaction'
import { toast } from 'sonner'
import { cartcont } from '../_Components/MysessionProvider/Cartcontext'

export default function Btncount({isIncremnt = false ,id , newcount} :{isIncremnt? :Boolean ,id:string , newcount: number}) {


const {updatecartcon}  = useContext(cartcont)
async function handelbtncount () {
    

 const  out =   await changecount(id,newcount )

 
     if(out ===null){
    toast.error("errorrrr ",{position: "top-right"})
    
}
else{
     toast.success(" item is updated  ",{position: "top-right"})
     updatecartcon(out)
}
}






  return (
    <Button onClick={handelbtncount} disabled={newcount == 0} className='cursor-pointer' >
        {isIncremnt? "+":"-"}
    </Button>
  )
}
