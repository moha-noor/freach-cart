"use server"
import { Getyourstoken } from "@/Utils/Utils";



export default async function Addtowishlist(productId : string) {


const token = await  Getyourstoken()


if(token){

 const response   = await  fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
    method: "post",
    body: JSON.stringify({productId}),
    headers : {"Content-Type": "application/json",
        token : token as string
    }
        
    
});



const finalresponse = await response.json();
console.log( "finalresponse Addtowishlist",finalresponse)

if (finalresponse.status==="success") {


    return true;
    
}
else{
    return false;
}
}







}










export async function removeitemfromwishlist(id:string) {
    
const token = await  Getyourstoken()
const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,
    {method: 'Delete',
        headers: { 
            token:token as string
        }
    }
)

const finalrec = await response.json()


if (finalrec.status==="success") {


    return true;
    
}
else{
    return null;
}
}