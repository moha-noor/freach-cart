"use client"

import { SessionProvider } from "next-auth/react"
import { ReactNode } from "react"
import Cartcontext from "./Cartcontext"




export default function MysessionProvider({children} : {children : ReactNode}) {
  return (
    <SessionProvider>
      
      <Cartcontext>
        {children}
        </Cartcontext>
        
    </SessionProvider>
  )
}
