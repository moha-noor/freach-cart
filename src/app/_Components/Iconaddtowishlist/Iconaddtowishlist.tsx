"use client"
import React, { useState } from 'react'
import Addtowishlist, { removeitemfromwishlist } from '@/app/wishlist/wishlistaction';
import { toast } from 'sonner';

export default function Iconaddtowishlist({ id }: { id: string }) {
  const [isInWishlist, setIsInWishlist] = useState(false);

  async function handleToggleWishlist() {
    if (isInWishlist) {
     
      const res = await removeitemfromwishlist(id);
      if (res) {
        setIsInWishlist(false);
        toast.success("Product removed from wishlist", { position: "top-right" });
      } else {
        toast.error("Error removing product", { position: "top-right" });
      }
    } else {
      
      const res = await Addtowishlist(id);
      if (res) {
        setIsInWishlist(true);
        toast.success("Product added to wishlist", { position: "top-right" });
      } else {
        toast.error("Error adding product", { position: "top-right" });
      }
    }
  }

  return (
    <div>
      <i
        onClick={handleToggleWishlist}
        className={`fa-solid fa-heart cursor-pointer ${isInWishlist ? "text-red-800" : "text-black"}`}
      ></i>
    </div>
  )
}





