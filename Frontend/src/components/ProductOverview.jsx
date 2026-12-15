import React from 'react'
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination"

const ProductOverview = () => {
  return (
    <>
    <div className="w-full ">
    <Card className='h-full'>
           <CardHeader>
            <CardTitle>Product overview</CardTitle>
            <CardAction>
              <div className='scale-80'>
              <span className='text-sm text-gray-400 cursor-pointer'>View All...</span>
              </div>
              </CardAction>
              </CardHeader>
              <CardContent className=''>
                <div className=''>
                <Table>
  
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Name
      </TableHead>
      <TableHead className="text-right ">Product ID</TableHead>
      <TableHead className="text-right ">Price</TableHead>
      <TableHead className="text-right ">Quantity</TableHead>
      <TableHead className="text-right ">Sale</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">
        <div className='flex gap-2 items-center justify-center mx-2'>
       <img src='https://thumbs.dreamstime.com/z/bottle-shampoo-white-background-36404654.jpg' alt='proImg'  className='h-12 w-12 '/>
       <p>Product Name</p>
        </div>
      </TableCell>
      <TableCell className="text-right ">#70668</TableCell>
      <TableCell className="text-right ">$250.00</TableCell>
      <TableCell className="text-right">25</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
             </Table>
                </div>
             <div>
                
             </div>
              </CardContent>
              {/* <CardFooter className="w-full flex justify-center border-t pt-4">
  <Pagination>
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious href="#" />
      </PaginationItem>

      <PaginationItem>
        <PaginationLink href="#">1</PaginationLink>
      </PaginationItem>

      <PaginationItem>
        <PaginationLink href="#" isActive>
          2
        </PaginationLink>
      </PaginationItem>

      <PaginationItem>
        <PaginationLink href="#">3</PaginationLink>
      </PaginationItem>

      <PaginationItem>
        <PaginationEllipsis />
      </PaginationItem>

      <PaginationItem>
        <PaginationNext href="#" />
      </PaginationItem>
    </PaginationContent>
  </Pagination>
</CardFooter> */}
          <h1>Pagination</h1>
          </Card>
    </div>
    </>
  )
}

export default ProductOverview