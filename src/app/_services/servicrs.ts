
import {  brandtype, CategoryType,  ProductType } from "../_interfaces/producttype";


export async function GetAllProducts(): Promise<ProductType[] | null> {

try { 
  const response = await  fetch('https://ecommerce.routemisr.com/api/v1/products', {cache: 'force-cache'})
const finalResponse = await response.json()

return finalResponse.data;

}

catch(error){
console.log("error",error);
return null;
}
}








export async function GetspecificProduct(id : string): Promise<ProductType | null> {

try { 
  const responsespecificProduct = await  fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
const finalResponsespecificProduct = await responsespecificProduct.json()

return finalResponsespecificProduct.data;

}

catch(error){
console.log("error",error);
return null;
}
}








export async function  GetAllCategories() : Promise<  CategoryType[] |null   >{


    try { 
  const response = await  fetch('https://ecommerce.routemisr.com/api/v1/categories')
const finalResponse = await response.json()
console.log("Categories:", finalResponse.data);

return finalResponse.data;

}

catch(error){
console.log("error",error);
return null;
}

}





export async function  Getbrands() : Promise<  brandtype[] |null   >{


    try { 
  const response = await  fetch('https://ecommerce.routemisr.com/api/v1/brands')
const finalResponse = await response.json()
console.log("brands:", finalResponse.data);

return finalResponse.data;

}

catch(error){
console.log("error",error);
return null;
}

}