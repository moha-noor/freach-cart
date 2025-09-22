"use server"


import { LoginType } from "../Login.type&scema";
import { cookies } from "next/headers";

export async function loginUser(data: LoginType) {
    try {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
    method: "POST",
    body: JSON.stringify(data),

    headers: {
      "Content-Type": "application/json"
    } 


});
 const finalresponse = await response.json();
 console.log("finalresponse", finalresponse); 

 if (finalresponse.message === "success") {

    const cookie = await cookies();
    cookie.set("usertoken", finalresponse.token ,{httpOnly:true ,sameSite:"strict"  ,maxAge: 60 * 60 * 24 * 5})






    return true;}
    else {  return finalresponse.message;
 }
  
} catch (error) {
  console.error("Error occurred while registering:", error);
}
}