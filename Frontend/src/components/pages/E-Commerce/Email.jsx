import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import React from 'react'
import { CiSettings } from "react-icons/ci";

const Email = () => {
  return (
    <div className=' h-full m-10 mx-15 '>
      <div className='flex flex-col gap-0'>
        <h1 className='text-2xl font-bold'>Email Settings</h1>
        <p>Configure email notifications and general email settings for your store</p>
      </div>
    <div className='mt-12'>
      <div className='flex gap-2 items-center  border-b-3 border-blue-500 w-fit text-blue-500'>
      <CiSettings  className='text-2xl'/>
      <h1>Genral Settings</h1>
      </div>
      <hr className='border-gray-400'/>
    </div>
    <Card className='mt-5 '>
      <CardHeader>
        <CardTitle className='text-xl'>
        General Email Settings
        </CardTitle>
      </CardHeader>
      <CardContent>
      <form>
              <div className=' flex flex-col space-y-5'>
               <div className='flex flex-col space-y-2 '>
                <Label>From Name</Label>
                <div className='flex flex-col'>
                <Input className='border border-black p-5' placeholder="Your Store Name"/>
                <p className='text-sm text-gray-400'>The name that appears in the "From" field of emails</p>
                </div>
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label >From Address</Label>
                <div className='flex flex-col'>
                <Input className='border border-black p-5' placeholder="gmail@yourStore.com"/>
                <p className='text-sm text-gray-400'>The email address that appears in the "From" field</p>
                </div>
               
               </div>

               <div className='flex flex-col space-y-2 '>
                <Label>Email Footer Text</Label>
                <div className='flex flex-col'>
                <Textarea className='h-24'placeholder='Thank you for shopping with us...'/>
                <p className='text-sm text-gray-400'>Text that appears at the bottom of all emails</p>
                </div>
              
               </div>

              </div>
              <Button className='m-5 ml-0 p-5 bg-blue-500 hover:bg-blue-600'>Save Setting</Button>
             </form>
      </CardContent>
    </Card>
   
    </div>
  )
}

export default Email