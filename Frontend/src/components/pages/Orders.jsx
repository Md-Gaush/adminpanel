import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import React from 'react'
import { CiSearch } from 'react-icons/ci'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { GrCube } from "react-icons/gr";
import { Badge } from '@/components/ui/badge'
import { CiCalendarDate } from "react-icons/ci";

const Orders = () => {
  return (
    <div className='flex flex-col space-y-8 m-8 '>
    <div className=' bg-gray-50'> 

     <div className='flex flex-col space-y-3'>
      <div className='border border-gray-100 shadow'>
       <div className='flex p-7 items-center justify-between bg-white'>
       <div>
        <h1 className='text-2xl font-bold'>Orders Management</h1>
        <p className='text-sm'>Manage customer orders, payments, and delivery status</p>
       </div>
           
       </div>
      <div className=' m-3 flex flex-col space-y-6 '>
      <div className='relative mx-5'>
               <Input placeholder='Search By Order Id...' className='placeholder:text-red-600 pr-5 p-5'/>
               <CiSearch className='absolute top-3 right-5 cursor-pointer text-2xl' />
            </div>
        <div className='flex gap-3 m-3 mx-5'>

            <Select value="" onValueChange="">
                    <SelectTrigger className="w-fit">
                      <SelectValue placeholder="All Order Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Confirmed">Confirmed</SelectItem>
                        <SelectItem value="Packed">Packed</SelectItem>
                        <SelectItem value="Shipped">Shipped</SelectItem>
                        <SelectItem value="Out For Delevery">Out For Delevery</SelectItem>
                        <SelectItem value="Delevery">Delevery</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                      </SelectGroup>
                    </SelectContent>
              </Select>

              <Select value="" onValueChange="">
                    <SelectTrigger className="w-fit">
                      <SelectValue placeholder="All Payment Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Paid">Paid</SelectItem>
                        <SelectItem value="Failed">Failed</SelectItem>
                      </SelectGroup>
                    </SelectContent>
              </Select>
             
         </div>
      </div>
      </div>
     
   </div>
    </div>
      <div className='border-2 bg-gray-50 '>
      <h1 className='bg-blue-100 p-5 font-semibold text-2xl'>All Orders</h1>
      <Table className=''>
 

  <TableHeader>
    <TableRow>
      <TableHead className="">Order Info</TableHead>
      <TableHead>Customer Details</TableHead>
      <TableHead>Order Status</TableHead>
      <TableHead>Payment</TableHead>
      <TableHead>Amount</TableHead>
      <TableHead>Created Date</TableHead>
     
      <TableHead className="text-right">Actions</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody className=''>

    <TableRow className='h-15  '>
      <TableCell className="font-medium">
        <div className='flex gap-2 items-center'>
        <GrCube className='text-4xl bg-blue-200 text-blue-800 p-1'/>
         <div className='flex flex-col scale-90'>
           <h1> #1</h1>
           <p>2 items</p>
         </div>
        </div>
      </TableCell>
      <TableCell>8809871922</TableCell>
      <TableCell>
        <div className='flex gap-1'>
        <Button className='bg-blue-400 hover:bg-blue-500 h-7'  variant='outline'>Confirm</Button>
        <Button className='bg-red-500 hover:bg-red-600 h-7' variant='outline' >Cancle</Button>
        </div>
      </TableCell>
      <TableCell >
        <div className='flex flex-col space-y-0.5'>
          <h1>COD</h1>
          <Badge className='bg-amber-200' variant='outline'>Pending</Badge>
        </div>
      </TableCell>
      <TableCell>	
      ₹2220</TableCell>
      <TableCell >
        <div className='flex items-center  gap-0.5'>
        <CiCalendarDate className='text-xl' />
          <p className='text-xs'>Feb 2, 2026, 01:55 PM</p>
        </div>
      </TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  

  </TableBody>
</Table>

      </div>
    </div>
   
  )
}

export default Orders