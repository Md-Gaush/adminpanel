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

import { Badge } from '@/components/ui/badge'
import { useNavigate } from 'react-router-dom'

const ProductAll = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col space-y-8 m-8'>
    <div className=' bg-gray-50'> 

     <div className='flex flex-col space-y-3'>
      <div className='border border-gray-100 shadow'>
       <div className='flex p-7 items-center justify-between bg-white'>
       <div>
        <h1 className='text-2xl font-bold'>Product Management</h1>
        <p className='text-sm'>Create and manage your products</p>
       </div>
       <div className='flex gap-1'>
         <Button className='p-5 cursor-pointer' variant='outline' onClick={()=>navigate('/admin/products/add/')}>Add Product</Button>
       </div>
     
       </div>
      <div className=' m-3 flex flex-col space-y-6'>
      <div className='relative'>
               <Input placeholder='Enter Here' className='placeholder:text-red-600 pr-5 p-6'/>
               <CiSearch className='absolute top-3 right-5 cursor-pointer text-2xl' />
            </div>
        <div className='flex gap-3 m-3'>

            <Select value="" onValueChange="">
                    <SelectTrigger className="w-fit">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Category1">Category 1</SelectItem>
                        <SelectItem value="Category">Category 2</SelectItem>
                        <SelectItem value="Category3">Category 3</SelectItem>
                      </SelectGroup>
                    </SelectContent>
              </Select>

              <Select value="" onValueChange="">
                    <SelectTrigger className="w-fit">
                      <SelectValue placeholder="All Sub-Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Category1">Sub-Category 1</SelectItem>
                        <SelectItem value="Category">Sub-Category 2</SelectItem>
                        <SelectItem value="Category3">Sub-Category 3</SelectItem>
                      </SelectGroup>
                    </SelectContent>
              </Select>

              <Select value="" onValueChange="">
                    <SelectTrigger className="w-fit">
                      <SelectValue placeholder="Select an Category" className='text-black placeholder:text-balance' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Category1">Category 1</SelectItem>
                        <SelectItem value="Category">Category 2</SelectItem>
                        <SelectItem value="Category3">Category 3</SelectItem>
                      </SelectGroup>
                    </SelectContent>
              </Select>

              <Select value="" onValueChange="">
                    <SelectTrigger className="w-fit">
                      <SelectValue placeholder="Brand" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Brand1">Brand 1</SelectItem>
                        <SelectItem value="Brand2">Brand 2</SelectItem>
                        <SelectItem value="Brand3">Brand 3</SelectItem>
                      </SelectGroup>
                    </SelectContent>
              </Select>
             
         </div>
      </div>
      </div>
     
   </div>
    </div>
      <div className='border-2 bg-gray-50 '>
      <Table className=''>
 
  <TableHeader>
    <TableRow>
      <TableHead className="">Product</TableHead>
      <TableHead>Brand</TableHead>
      <TableHead>Category</TableHead>
      <TableHead>Price</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>stock</TableHead>
      <TableHead className="text-right">Actions</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody className=''>
    <TableRow className='h-15 '>
      <TableCell className="font-medium">
        <div className='flex gap-2 items-center'>
          <img src='https://images.pexels.com/photos/31284696/pexels-photo-31284696.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31284696.jpg&fm=jpg' alt='img' className='h-12 w-12'/>
          <h1>Name</h1>
        </div>
      </TableCell>
      <TableCell>centrum</TableCell>
      <TableCell><Badge >kids</Badge></TableCell>
      <TableCell >$250.00</TableCell>
      <TableCell><Badge >Active</Badge></TableCell>
      <TableCell >5</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
    <TableRow className='h-15 '>
      <TableCell className="font-medium">
        <div className='flex gap-2 items-center'>
          <img src='https://images.pexels.com/photos/31284696/pexels-photo-31284696.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31284696.jpg&fm=jpg' alt='img' className='h-12 w-12'/>
          <h1>Name</h1>
        </div>
      </TableCell>
      <TableCell>centrum</TableCell>
      <TableCell><Badge >kids</Badge></TableCell>
      <TableCell >$250.00</TableCell>
      <TableCell><Badge >Active</Badge></TableCell>
      <TableCell >5</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
    <TableRow className='h-15 '>
      <TableCell className="font-medium">
        <div className='flex gap-2 items-center'>
          <img src='https://images.pexels.com/photos/31284696/pexels-photo-31284696.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31284696.jpg&fm=jpg' alt='img' className='h-12 w-12'/>
          <h1>Name</h1>
        </div>
      </TableCell>
      <TableCell>centrum</TableCell>
      <TableCell><Badge >kids</Badge></TableCell>
      <TableCell >$250.00</TableCell>
      <TableCell><Badge >Active</Badge></TableCell>
      <TableCell >5</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
    <TableRow className='h-15 '>
      <TableCell className="font-medium">
        <div className='flex gap-2 items-center'>
          <img src='https://images.pexels.com/photos/31284696/pexels-photo-31284696.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31284696.jpg&fm=jpg' alt='img' className='h-12 w-12'/>
          <h1>Name</h1>
        </div>
      </TableCell>
      <TableCell>centrum</TableCell>
      <TableCell><Badge >kids</Badge></TableCell>
      <TableCell >$250.00</TableCell>
      <TableCell><Badge >Active</Badge></TableCell>
      <TableCell >5</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
    <TableRow className='h-15 '>
      <TableCell className="font-medium">
        <div className='flex gap-2 items-center'>
          <img src='https://images.pexels.com/photos/31284696/pexels-photo-31284696.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31284696.jpg&fm=jpg' alt='img' className='h-12 w-12'/>
          <h1>Name</h1>
        </div>
      </TableCell>
      <TableCell>centrum</TableCell>
      <TableCell><Badge >kids</Badge></TableCell>
      <TableCell >$250.00</TableCell>
      <TableCell><Badge >Active</Badge></TableCell>
      <TableCell >5</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>

  </TableBody>
</Table>

      </div>
    </div>
   
  )
}

export default ProductAll