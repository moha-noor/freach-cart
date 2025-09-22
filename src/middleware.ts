import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";


export default async function middleware( req : NextRequest) {



   const jwttoken = await getToken({req})

  


if(jwttoken){
    return NextResponse.next()
}


    
return NextResponse.redirect(`${process.env.MYDOMAIN}/login`)

}


export const config ={
    matcher : ['/Cart:path*']
}
