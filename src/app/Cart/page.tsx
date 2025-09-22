import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Getyourstoken } from '@/Utils/Utils'
import React from 'react'
import { cartrestype, itemtype, ProductType } from '../_interfaces/producttype'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Getuserscart } from '../_services/cart.server'
import Btnremoveiteam from './Btnremoveiteam'
import Btncount from './Btncount'
import Link from 'next/link'


export default async function Cart() {



 async function HandelGetusercart() : Promise<cartrestype>{


  const rec = await Getuserscart()
  return rec ;

  }

const {numOfCartItems, products,totalCartPrice } = await HandelGetusercart()


  return (
    <>
    
    <div>
      <h1>you will buy : {totalCartPrice} </h1>
      <h2>number of items {numOfCartItems} </h2>
    </div>
    <div className='flex right-0 top-15 fixed'>
      <Link href={"Cart/Payment"}>
      <Button  className='cursor-pointer '>pay</Button>
      </Link>
      <Button  variant={'destructive'} className='cursor-pointer'>delete</Button>
    </div>
   

   <div className='w-1/2 mx-auto'>
     <Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px] text-center">prodect</TableHead>
      <TableHead className=" ">price</TableHead>
      <TableHead className=" ">count</TableHead>
      <TableHead className=" ">actions</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {products.map((item : itemtype) => <TableRow key={item._id}>
      <TableCell className="font-medium"> 
        <div>
          <img src={item.product.imageCover} alt={item.product.title} />
        </div>
         </TableCell>
      <TableCell> {item.price} </TableCell>
      <TableCell>{item.count}</TableCell>
      <TableCell className="text-right h-[100px]">
        <div>
          <div className='flex gap-1 items-center'>
            <Btncount isIncremnt id={item.product.id} newcount={item.count + 1} />
            <Input className=' w-8 h-8' value={item.count}/>
            <Btncount id={item.product.id} newcount={item.count - 1}/>
          </div>
          <Btnremoveiteam id={item.product.id} />
        </div>
      </TableCell>
    </TableRow> )}
  </TableBody>
</Table>
   </div>


    </>
  )
}


