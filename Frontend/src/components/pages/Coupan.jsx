import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Button } from '../ui/button'
import { Field, FieldGroup, FieldLabel } from '../ui/field'
import { Checkbox } from '../ui/checkbox'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '../ui/badge'
import { TbEdit } from "react-icons/tb";
import { MdDelete } from "react-icons/md";


const Coupan = () => {
  return (
    <div className='p-4 flex flex-col space-y-4 '>
    <div>
      <h1 className='text-2xl font-semibold'>Coupon Management</h1>
    </div>
    <div className='flex  gap-3'>
    <Card className='w-1/3 '>
      <CardHeader>
        <CardTitle className='text-xl'>Add Coupon</CardTitle>
      </CardHeader>
      <CardContent>
      <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="code">Coupon Code *</Label>
              <Input
                id="code"
                type="text"
                placeholder="SAVE20"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Discount Type *</Label>
              <div className='grid grid-cols-2 gap-2'>
              <Button variant='outline' className='cursor-pointer'>% percent</Button>
              <Button variant='outline' className='cursor-pointer'>$ Flat</Button>
              </div>
             
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">Coupon Code *</Label>
              <Input
                id="code"
                type="text"
                placeholder="SAVE20"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">Coupon Code *</Label>
              <Input
                id="code"
                type="text"
                placeholder="SAVE20"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">Coupon Code *</Label>
              <Input
                id="code"
                type="date"
                placeholder="SAVE20"
                required
              />
              <div className='flex items-center gap-2'>
                <Checkbox/>
                <p>Active</p>
              </div>
            </div>
             <Button variant='outline' className='cursor-pointer p-6 bg-blue-400 hover:bg-blue-500'>Add Coupon</Button>
          </div>
          
        </form>
      </CardContent>
    </Card>
    <Card className='w-2/3 h-fit '>
     <CardHeader>
      <CardTitle className='text-xl'>All Coupons</CardTitle>
     </CardHeader>
     <CardContent>
     <Table>

  <TableHeader>
    <TableRow>
      <TableHead className="">Code</TableHead>
      <TableHead>Discount</TableHead>
      <TableHead>Min Cart</TableHead>
      <TableHead>Used</TableHead>
      <TableHead>Expiry</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">SAVE30</TableCell>
      <TableCell>	20%</TableCell>
      <TableCell>₹200</TableCell>
      <TableCell>0</TableCell>
      <TableCell>11/2/2026</TableCell>
      <TableCell><Badge>Active</Badge></TableCell>
      <TableCell className="text-right">
        <div className='flex items-center justify-center gap-1 '>
          <TbEdit className='text-2xl'/>
          <MdDelete className='text-2xl'/>
          </div>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
     </CardContent>
    </Card>
    </div>
    </div>
  )
}

export default Coupan