"use server"
import { Getyourstoken } from "@/Utils/Utils";
import { cartrestype } from "../_interfaces/producttype";

export async function Getuserscart() : Promise<cartrestype>{

   const token = await  Getyourstoken()

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart",
    {
    headers : {
        token : token as string
    },
    cache: 'force-cache'
  }
  )

const finalresponse = await response.json()


const {numOfCartItems , data: {products ,totalCartPrice} ,cartId} = finalresponse ;

return {numOfCartItems, products,totalCartPrice , cartId}
}