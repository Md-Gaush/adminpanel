import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox';
import React, { useState } from 'react'
import { FaCarSide } from "react-icons/fa";
import { MdOutlinePayments } from "react-icons/md";
import { CiBank } from "react-icons/ci";
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RiSave3Line } from "react-icons/ri";

const Payment = () => {

  const [cashEnabled, setCashEnabled] = useState(false);
  const [checkEnabled, setCheckEnabled] = useState(false);
  const [bankEnabled, setBankEnabled] = useState(false);

  return (
    <div className='  grid grid-cols-1   space-y-6 m-15 ml-35 w-2/3'>

      <div className=''>
      <h1 className='text-3xl font-semibold'>Payment Settings</h1>
      <p className='text-xs text-gray-500'>Configure available payment methods for your customers</p>
      
      </div>

      <Card className='w-full'>
        <CardHeader>
          <CardTitle className='flex items-center justify-between '>
            <div className='flex gap-3 items-center '>
            <FaCarSide className='text-2xl  text-blue-400' />
            Cash on Delivery
            </div>
            <CardAction>
              <div className='flex gap-3'>
              <Checkbox className='size-5 border border-black'
              checked={cashEnabled}
              onCheckedChange={(value)=>setCashEnabled(value)}
              />
              <h1 className='text-gray-700'> Enable</h1>
              </div>
        
        </CardAction>
     
          </CardTitle>
        </CardHeader>
        {
          cashEnabled && 
            <CardContent>
             <form>
              <div className=' flex flex-col space-y-5'>
               <div className='flex flex-col space-y-2 '>
                <Label>Title</Label>
                <Input className='border border-black' placeholder="Cash On Delevery"/>
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label >Description</Label>
                <Input className='border border-black' placeholder="Pay with cash upon delivery."/>
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label>Instructions</Label>
               <Textarea className='h-22' placeholder='Pay with cash when the order arrives at your doorstep.'/>
               </div>

              </div>
             </form>
            </CardContent>
        }
       
      </Card>

      <Card className='w-full'>
        <CardHeader>
          <CardTitle className='flex items-center justify-between '>
            <div className='flex gap-3 items-center '>
            <MdOutlinePayments className='text-2xl  text-blue-400' />
            Check Payments
            </div>
            <CardAction>
              <div className='flex gap-2'>
              <Checkbox
           className='size-5 border border-black'
           checked={checkEnabled}
           onCheckedChange={(value)=>setCheckEnabled(value)}
           />
           <h1 className='text-gray-700'>Enable</h1>
              </div>
        
        </CardAction>
          </CardTitle>
        </CardHeader>
        {
           checkEnabled && 
            <CardContent>
          <form>
              <div className=' flex flex-col space-y-5'>
               <div className='flex flex-col space-y-2 '>
                <Label>Title</Label>
                <Input className='border border-black' placeholder=" Check Payments"/>
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label >Description</Label>
                <Input className='border border-black' placeholder="Send a check to our store address."/>
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label>Instructions</Label>
               <Textarea className='h-22'placeholder='Please send a check to our store address. Your order will be processed once the payment is received.'/>
               </div>

              </div>
             </form>
         </CardContent>
        }
       
      </Card>

      <Card className='w-full'>
        <CardHeader>
          <CardTitle className='flex items-center justify-between '>
            <div className='flex gap-3 items-center '>
            <CiBank className='text-2xl  text-blue-600' />
            Direct Bank Transfer
            </div>
            <CardAction>
              <div className='flex gap-2'>
              <Checkbox className='size-5 border border-black'
              checked={bankEnabled}
              onCheckedChange={(value)=>setBankEnabled(value)}
              />
              <h1 className='text-gray-700'>Enable</h1>
              </div>
         
        </CardAction>
          </CardTitle>
        </CardHeader>
        {
          bankEnabled && 
          <CardContent>
           <form>
              <div className=' flex flex-col space-y-5'>
               <div className='flex flex-col space-y-2 '>
                <Label>Title</Label>
                <Input className='border border-black' placeholder=" Check Payments"/>
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label >Description</Label>
                <Input className='border border-black' placeholder="Send a check to our store address."/>
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label>Instructions</Label>
               <Textarea className='h-22'placeholder='Please send a check to our store address. Your order will be processed once the payment is received.'/>
               </div>

              </div>
             </form>

        </CardContent>
       
        }
        
      </Card>
     <div className='flex justify-end'>
      <Button className='p-6 bg-blue-500 hover:bg-blue-600 cursor-pointer'><RiSave3Line /> Save Payment Settings</Button>
     </div>

    </div>
  )
}

export default Payment