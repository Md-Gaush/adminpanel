import React from 'react'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Revenue from './RevenueDashboard'
import RevenueDashboard from './RevenueDashboard'
import { TrendingUp } from 'lucide-react'
import ProductOverview from './ProductOverview'

const Dashboard = () => {
  return (
    <div className="h-full w-full flex flex-col space-y-3  ">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ">
      
      <Card className="h-28   ">
        <CardHeader className="flex flex-row items-center justify-between  ">
          <div>
          <CardTitle className="text-xs font-sans scale-95">
              Total Sales
            </CardTitle>
            <CardDescription className=" font-bold">
              15,130
            </CardDescription>
          </div>
    
    <div className='flex gap-0.5'>

    <div className="flex items-center gap-1 text-green-600">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-green-500 text-sm font-semibold">
            +13%
          </span>
                    </div>
         
    </div>
         
        </CardHeader>
    
        <CardContent className=''>
          <p className="text-xs text-muted-foreground">
            Compared to last month
          </p>
        </CardContent>
      </Card>
      <Card className="h-28">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 ">
          
          <div className=''>
            
          <CardTitle className="text-xs font-sans scale-95">
              Total Income
            </CardTitle>
            <CardDescription className=" font-bold">
             $ 15,130
            </CardDescription>
          </div>
    
          <span className="text-green-500 text-sm font-semibold">
            +18%
          </span>
        </CardHeader>
    
        <CardContent>
          <p className="text-xs text-muted-foreground">
            Compared to last month
          </p>
        </CardContent>
      </Card>
      <Card className="h-28">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 ">
          <div>
          <CardTitle className="text-xs font-sans scale-95">
            Orders Paid
            </CardTitle>
            <CardDescription className=" font-bold">
              15,130
            </CardDescription>
          </div>
    
          <span className="text-green-500 text-sm font-semibold">
            +13%
          </span>
        </CardHeader>
    
        <CardContent>
          <p className="text-xs text-muted-foreground">
            Compared to last month
          </p>
        </CardContent>
      </Card>
      <Card className="h-28">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 ">
          <div>
            <CardTitle className="text-xs font-sans scale-95">
            Total Visitor
            </CardTitle>
            <CardDescription className=" font-bold">
              15,130
            </CardDescription>
          </div>
    
          <span className="text-green-500 text-sm font-semibold">
            +13%
          </span>
        </CardHeader>
    
        <CardContent>
          <p className="text-xs text-muted-foreground">
            Compared to last month
          </p>
        </CardContent>
      </Card>
    
        </div>
 
 {/* tables */}
        <div className='flex gap-2 items-start justify-between '>
          {/* top selles */}
        <div className=" w-full lg:w-1/2 h-[400px]">
          <Card className='h-full'>
           <CardHeader>
            <CardTitle>Top selling product</CardTitle>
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
      <TableHead className="w-[100px]">Product</TableHead>
      <TableHead className="text-right ">Category</TableHead>
      <TableHead className="text-right ">Total sale</TableHead>
   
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
      <TableCell className="text-right ">Paid</TableCell>
     
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
             </Table>
                </div>
             
              </CardContent>
           
          </Card>
          </div>
          {/* top orders */}
          <div className=" w-full lg:w-1/2 h-[400px]">
          <Card className='h-full'>
           <CardHeader>
            <CardTitle>Top Orders</CardTitle>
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
      <TableHead className="w-[100px]">Product</TableHead>
      <TableHead className="text-right ">Category</TableHead>
      <TableHead className="text-right ">Price</TableHead>
   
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
      <TableCell className="text-right ">Paid</TableCell>
     
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
             </Table>
                </div>
             
              </CardContent>
           
          </Card>
          </div>
       </div>
  

      {/* Revenue part */}
     <RevenueDashboard/>
     {/* ProductOverview */}
     <ProductOverview/>
  </div>
  
  )
}

export default Dashboard