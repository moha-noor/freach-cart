"use server"
import { Getyourstoken } from "@/Utils/Utils";


export async function Getwishlist(){

   const token = await  Getyourstoken()

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist",
    {
    headers : {
        token : token as string
    },
    cache: 'no-store'
  }
  )

const finalresponse = await response.json()

console.log(  "getwishlist" ,finalresponse)

return finalresponse?.data || [];




}