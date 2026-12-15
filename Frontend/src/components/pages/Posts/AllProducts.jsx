import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import axios from "axios";
import { POSTCREATE_END_API } from "@/lib/Constant";
import toast from "react-hot-toast";
import { Badge } from "@/components/ui/badge";

const AllProducts = () => {
  const [posts,setPosts] = useState(null)
  console.log("ye sab posts hai",posts)
   const fetchPosts = async()=>{
    try {
       const res = await axios.get(`${POSTCREATE_END_API}/getAll-posts`)
       console.log("ye sab posts hai",res?.data?.data)
       setPosts(res?.data?.data)
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
   }
   useEffect(()=>{
     fetchPosts()
   },[])

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Product List</CardTitle>
          <CardAction>
            <div className="relative ">
              <Input className="p-5" placeholder="Search Here..." />
              <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-2xl cursor-pointer" />
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className='hover:bg-blue-100 bg-blue-50'>
                <TableHead className="">POST</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead className="text-right ">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
            {
              posts?.map((post)=>(
             
                <TableRow className='hover:bg-red-100'>
                  <TableCell className="font-medium">
                  <div className="flex items-center gap-2 " >
         <img src={`${post?.postImage?.url}`} alt='postImg'  className='h-14 w-14 rounded-xl'/>
          <h1>{post?.title}</h1>
          </div>
                  </TableCell>
                  <TableCell>{post?.category?.name}</TableCell>
                  <TableCell>
                    <Badge className='p-1.5'>  {post?.status} </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="grid ">
                      <h1 className="text-sm text-gray-600">{post?.status}</h1>
                      <h1> {post?.createdAt?.split("T")[0]}</h1>
                    </div>
                  
                   </TableCell>
                  <TableCell >
    <div className="flex justify-end gap-2">
      <button aria-label="Edit">
        <FaRegEdit className="text-lg cursor-pointer" />
      </button>
      <button aria-label="Delete">
        <MdDeleteOutline className="text-2xl text-red-500 cursor-pointer" />
      </button>
    </div>
  </TableCell>
                </TableRow>
             
              ))
            }
            </TableBody>

            {/* <TableFooter>
              <TableRow>
                <TableCell colSpan={5} className="text-right">
                  
                </TableCell>
              </TableRow>
            </TableFooter> */}
          </Table>
        </CardContent>
        <CardFooter>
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
        </CardFooter>
      </Card>
    </>
  );
};

export default AllProducts;
