"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { CashOrder, Checkoutsession } from '../Cartaction'
import { Getuserscart } from '@/app/_services/cart.server'
import { toast } from 'sonner'
import { cartcont } from '@/app/_Components/MysessionProvider/Cartcontext'

export default function Payment() {
const {updatecartcon}  = useContext(cartcont)
const inputcity = useRef<HTMLInputElement>(null)
const inputphone = useRef<HTMLInputElement>(null)
const inputdetails = useRef<HTMLInputElement>(null)


const [cartId, setcartId] = useState<null|string>(null)


async function handelgettinguc() {
    const rec = await Getuserscart()
    setcartId(rec.cartId)
}

useEffect(function(){
    handelgettinguc()
}

    , [])



    async function CreateCashOrder() {
        const address = {
            city: inputcity.current?.value ||"",
            phone: inputphone.current?.value ||"",
            details: inputdetails.current?.value ||"",
        
        
        }
      const issucss  = await CashOrder(cartId || "",address)
      if(issucss){
    toast.success("order created ",{position: "top-right"})
     updatecartcon(0)
    
}
else{
     toast.error(" error  ",{position: "top-right"})
    
}
    }
    async function CreateonlineOrder() {
        const address = {
            city: inputcity.current?.value ||"",
            phone: inputphone.current?.value ||"",
            details: inputdetails.current?.value ||"",
        
        
        }
      const rec  = await Checkoutsession(cartId || "",address)
      if(rec== false){
        toast.error(" error  ",{position: "top-right"})
   
     
    
}
else{ 
    window.open(rec , "_self")
     updatecartcon(0)
    
}
    }


  return (
    <div className='w-1/2 mx-auto'>
        <div>
            <Label>city</Label>
            <Input ref={inputcity}/>
        </div>
        <div>
            <Label>phone</Label>
            <Input ref={inputphone}  type='tel'/>
        </div>
        <div>
            <Label>details</Label>
            <Input ref={inputdetails}/>
        </div>
        <Button onClick={CreateCashOrder}  className='cursor-pointer '>pay cash</Button>
        <Button onClick={CreateonlineOrder}  className='cursor-pointer '>pay online</Button>
    </div>
  )
}
