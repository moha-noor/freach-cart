"use server"

import { Getyourstoken } from "@/Utils/Utils"

import { revalidatePath } from "next/cache";

import { shippingAddresstype } from "../_interfaces/producttype";



export default async function Addtocart(productId : string) {


const token = await  Getyourstoken()

console.log("Token:", token);

if(token){

 const response   = await  fetch('https://ecommerce.routemisr.com/api/v1/cart', {
    method: "post",
    body: JSON.stringify({productId}),
    headers : {"Content-Type": "application/json",
        token : token as string
    }
        
    
});



const finalresponse = await response.json();

if (finalresponse.status==="success") {

    revalidatePath('/Cart')
    return finalresponse.numOfCartItems;
    
}
else{
    return false;
}
}







}

export async function removeitemfromcart(id:string) {
    
const token = await  Getyourstoken()
const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,
    {method: 'Delete',
        headers: { 
            token:token as string
        }
    }
)

const finalrec = await response.json()


if (finalrec.status==="success") {

    revalidatePath('/Cart')
    return finalrec.numOfCartItems;
    
}
else{
    return null;
}
}
export async function changecount (id:string , count : number) {
    
const token = await  Getyourstoken()
const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,
    {method: 'put',
        headers: { 
            "Content-Type": "application/json",
            token:token as string
        },
        body: JSON.stringify({count})
    }
)

const finalrec = await response.json()


if (finalrec.status==="success") {

    revalidatePath('/Cart')
    return finalrec.numOfCartItems;
    
}
else{
    return null;
}
}
export  async function CashOrder(cartid: string ,shippingAddress : shippingAddresstype) {


const token = await  Getyourstoken()


if(token){

 const response   = await  fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartid}`, {
    method: "post",
    body: JSON.stringify({shippingAddress}),
    headers : {"Content-Type": "application/json",
        token : token as string
    }
        
    
});



const finalresponse = await response.json();

if (finalresponse.status==="success") {

    revalidatePath('/Cart')
    return true;
    
}
else{
    return false;
}
}







}

















export  async function Checkoutsession(cartid: string ,shippingAddress : shippingAddresstype) {


const token = await  Getyourstoken()


if(token){

 const response   = await  fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartid}?url=http://localhost:3000`, {
    method: "post",
    body: JSON.stringify({shippingAddress}),
    headers : {"Content-Type": "application/json",
        token : token as string
    }
        
    
});



const finalresponse = await response.json();
console.log( "final crat orders" ,finalresponse)
if (finalresponse.status==="success") {

    // revalidatePath('/Cart')
    return finalresponse.session.url;
    
}
else{
    return false;
}
}







}









