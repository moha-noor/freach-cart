"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { RegisterType, schema } from './register.type&scema'
import { registerUser } from './register.action/register.action'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

export default function Registerform() {

const router = useRouter();

 const reacthookform  = useForm(
  {resolver: zodResolver(schema)
  }
 )
const  {control ,handleSubmit } = reacthookform

async function btnsubmit(data: RegisterType){

 const  isRegistered = await registerUser(data)

 if (isRegistered === true) {
   toast.success("Registration successful!" ,{position:"top-right" ,duration:4000});
    router.push('/login');
 } else {
   toast.error(isRegistered,{position:"top-right" ,duration:4000});
 }
}
  return (
    <div className=' mt-10'>
      <Form     {...reacthookform}>
  
<form onSubmit={handleSubmit(btnsubmit)}>
  <FormField 
    control={control}
    name="name"
    render={( {field}) => (
      <FormItem>
        <FormLabel> userName</FormLabel>
        <FormControl>
          <Input {...field} 
          className='mb-4'
            placeholder="Enter your username"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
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
  <FormField
    control={control}
    name="rePassword"
    render={({field}) => (
      <FormItem>
        <FormLabel> rePassword</FormLabel>
        <FormControl>
          <Input type='password' {...field} 
          className='mb-4'
            placeholder="Enter your rePassword"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={control}
    name="phone"
    render={({field}) => (
      <FormItem>
        <FormLabel> phone</FormLabel>
        <FormControl>
          <Input type='tel' {...field} 
          className='mb-4'
            placeholder="Enter your phone"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />



<Button className=' cursor-pointer ' type='submit'> Register</Button>

</form>
</Form>
</div>
  )
}
