import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import React from 'react'
import { LiaEyeSolid } from "react-icons/lia";
import { MdOutlineWatchLater } from "react-icons/md";

const Visibility = () => {
  return (
    <div className='min-h-screen  flex  justify-center'>
      <Card className='w-2/3'>
        <CardHeader>
          <CardTitle className='text-2xl'>Store Visibility</CardTitle>
          <CardDescription className='text-sm text-gray-400'>Control who can see your store and when it becomes available to customers.</CardDescription>
        </CardHeader>
        <hr className='border-0.5 border-gray-400'/>
        <CardContent className='flex flex-col space-y-4'>
          <div className='bg-green-100 flex gap-2 items-center justify-start h-18  '>
          <LiaEyeSolid  className='text-3xl ml-3 text-green-800'/>
          <div>
            <p className='text-green-800'>Store is currently Live</p>
            <p className='text-sm text-green-800'>Your store is visible to all visitors and customers can make purchases.</p>
          </div>
          </div>

          <div className='flex flex-col  '>
           <h1 className='text-xl font-semibold mb-5 '>Choose Store Visibility</h1>
           <div className='flex flex-col space-y-2  '>

           <RadioGroup defaultValue="option-one">
             <div className='flex gap-4 border border-blue-400 bg-blue-50 p-3 rounded-xl'>
             <RadioGroupItem value="option-one" id="option-one" className='border border-black'/>
              <div className='flex flex-col items-start space-y-2'>
            <div className='flex justify-center gap-3'>
            <LiaEyeSolid className='text-green-600 text-2xl' />
           <p className=' font-semibold'>Live Store</p>
            </div>
             <p className='text-sm'>Your store is fully operational and visible to all visitors. Customers can browse products, add items to cart, and complete purchases.</p>
             <div className='flex gap-2 items-centerx'>
              <div className='border border-green-600 h-2 w-2 bg-green-700 rounded-full'></div>
              <p className='text-xs text-green-500'>Recommended for active stores</p>
             </div>
              </div>
             </div>

             <div className='flex gap-4  border border-blue-400 bg-blue-50 p-3 rounded-xl '>
             <RadioGroupItem value="option-two" id="option-two" className='border border-black' />
              <div className='flex flex-col space-y-2'>
              <div className='flex items-center gap-2'> 
              <MdOutlineWatchLater className='text-xl text-amber-700' />
              <h1 className='font-semibold'>Coming Soon</h1>
              </div>
             <p className='text-sm text-gray-600'>Hide your store from public view while you're setting up. Visitors will see a "Coming Soon" page instead of your store. Only administrators can access the store.</p>
             <h1>Hello</h1>
              </div>
             </div>
             </RadioGroup>
           </div>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}

export default Visibility