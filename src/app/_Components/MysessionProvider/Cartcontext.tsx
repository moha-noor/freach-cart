 "use client"
 import React, { createContext, ReactNode, useState } from 'react'




export const cartcont = createContext({ cartcon : 0 ,updatecartcon: (n : number)=> {} })




export default function Cartcontext( {children}: {children : ReactNode}) {
    const [cartcon, setcartcon] = useState(0)
    function updatecartcon(newcont:number) {
        setcartcon(newcont)
    }
  return (
    <cartcont.Provider value={{cartcon,updatecartcon}}  > {children} </cartcont.Provider>
  )
}




