"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { LoginType, schema } from './Login.type&scema'
import { loginUser } from './Login.action/register.action'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
export default function Loginform() {

const router = useRouter();

 const reacthookform  = useForm(
  {resolver: zodResolver(schema)
  }
 )
const  {control ,handleSubmit } = reacthookform

async function btnsubmit(data: LoginType){


 const res = await signIn( "credentials" , {...data , redirect : false})

  if (res?.ok) {
toast.success("Login successful!" ,{position:"top-right" ,duration:4000});
window.location.href = "/";
  }
  else{
toast.error("Login failed",{position:"top-right" ,duration:4000});
  }

}
  return (
    <div className=' mt-10'>
      <Form     {...reacthookform}>
  
<form onSubmit={handleSubmit(btnsubmit)}>

  <FormField
    control={control}
    name="email"
    render={({field}) => (
      <FormItem>
        <FormLabel> Email</FormLabel>
        <FormControl>
          <Input type='email' {...field} 
          className='mb-4'
            placeholder="Enter your email"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
 
  <FormField
    control={control}
    name="password"
    render={({field}) => (
      <FormItem>
        <FormLabel> password</FormLabel>
        <FormControl>
          <Input type='password' {...field} 
          className='mb-4'
            placeholder="Enter your password"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />




<Button className=' cursor-pointer ' type='submit'> login</Button>

</form>
</Form>
</div>
  )
}
