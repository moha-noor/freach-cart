"use client"
import Link from 'next/link'
import React, { useContext, useEffect, useState } from 'react'
import LOGO  from '@img/freshcart-logo.svg'
import Image from 'next/image'      
import { signOut, useSession } from 'next-auth/react'
import { Getuserscart } from '@/app/_services/cart.server'
import { cartcont } from '../MysessionProvider/Cartcontext'

export default function Navbar() {

 const {cartcon}  =  useContext(cartcont)


 const { data: isauthen } = useSession()


  const [initcartcon, setinitcartcon] = useState(0)

useEffect(function(){
 Getuserscart().then(rec=>{setinitcartcon(rec.numOfCartItems)})
 
}, [])



function handleLogout() {
  signOut({redirect: true , callbackUrl : "/login"})
  
}





  return (
    <div className=''>
  <nav className=" bg-white shadow-md top-0 left-0 w-full">
    <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <Link href="/" className="hover:text-green-500">
        <Image src={LOGO} alt="freshcart" width={150} height={50} />
          </Link>
      <ul className="flex space-x-8 text-gray-700 font-medium">
        <li>
          <Link href="/" className="hover:text-green-500">
            Home
          </Link>
        </li>
        <li>
          <Link href="/categories" className="hover:text-green-500">
            categories
          </Link>
        </li>
        <li>
          <Link href="/brands" className="hover:text-green-500">
            brands
          </Link>
        </li>
        
        {!isauthen &&
        <>
        <li>
          <Link href="/register" className="hover:text-green-500">
            register
          </Link>
        </li>
        <li>
          <Link href="/login" className="hover:text-green-500">
            login
          </Link>
        </li>
        </>
          
        }
        {isauthen &&
        <>
       
        <li>
          <Link href="/wishlist" className="hover:text-green-500">
            wishlist
          </Link>
        </li>
        <li>
          <Link href="/Allproducts" className="hover:text-green-500">
            Allproducts
          </Link>
        </li>
         <li>
          <Link href="/Cart" className="hover:text-green-500">
            cart {cartcon || initcartcon}
          </Link>
        </li>
        <li>
          <span onClick={handleLogout} className=" cursor-pointer hover:text-green-500">
            logout
          </span>
        </li>
        </>
          
        }
        
      </ul>
    </div>
  </nav>

  </div>
  );


}
