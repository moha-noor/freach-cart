import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";


export async function Getyourstoken(){



  const cookie = await cookies()
  const sessionToken = cookie.get('next-auth.session-token')?.value

  const decodedsessiontoken = await decode({token: sessionToken, secret:process.env.NEXTAUTH_SECRET || ''})
  console.log(    "decodeeeed",decodedsessiontoken)
  return decodedsessiontoken?.cridtoken



}