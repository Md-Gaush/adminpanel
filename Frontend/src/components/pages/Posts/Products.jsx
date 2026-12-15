import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import RichTextEditor from "../RichTextEditor";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { POSTCATEGORY_END_API } from "@/lib/Constant";
import toast from "react-hot-toast";
import { FiEdit } from "react-icons/fi";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { setCategories } from "@/redux/categorySlice";
import useFetchCategory from "@/hook/useFetchCategory";


const PostCategoryManagement = () => {
  const { fetchCategory } = useFetchCategory();
 
  const {categories} = useSelector((store)=>store.Categories)
  console.log("dekho iss",categories)
  // categeory

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  

  // sub-categogry
  const [subCategories,setSubCategories] = useState([])
  const [parentCategory, setParentCategory] = useState('');
  const [subDescription,setSubDescription] = useState("")
  const [subCategory,setSubCategory] = useState("")
  const [subSlug,setSubSlug] = useState("")


  // handle Add Category
  const handleAddCategory = async() =>{
    const data = {name,slug,description}
    try {
      const res = await axios.post(`${POSTCATEGORY_END_API}/create-category`,data)
      toast.success(res?.data?.message)
      fetchCategory()
      setName("")
      setSlug("")
      setDescription("")

    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
   
  }

  // handle Add subCategory
  const handleSubCategory = async() =>{
    try {
      const data1 = {parentCategory,subCategory,subSlug,subDescription}
     const res = await axios.post(`${POSTCATEGORY_END_API}/create-subcategory`,data1)
     toast.success(res?.data?.message)
     fetchSubCategories()
     setParentCategory("")
     setSubCategories("")
     setSubDescription("")
     setSubSlug("")
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
   

  }
  
 

  // fetch sub-categories
  const fetchSubCategories = async()=>{
    try {
      const res = await axios.get(`${POSTCATEGORY_END_API}/getAll-subCategories`)
      setSubCategories(res?.data?.data)
      
    } catch (error) {
      toast.error(error?.response?.data?.message || "Fetching Sub-Category Error")
    }
  }
  console.log("sub_Categories",subCategories)

  useEffect(()=>{
  
    fetchSubCategories()
  },[])

  return (
    <div className="p-6 space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold">Post Category Management</h1>
        <p className="text-sm text-gray-500">
          Create and manage blog post categories and subcategories
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-2 gap-6">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* Add Category */}
          <Card>
            <CardHeader>
              <CardTitle>Add New Post Category</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                name='name'
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                 placeholder="Enter category name" />

                <Input 
                name='slug'
                type='text'
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="Enter category slug" />

              </div>

              
              <div className="grid gap-2">
                  <Label htmlFor="desc">Description</Label>
                  <RichTextEditor
                    value={description}
                    onChange={setDescription}
                  />
                </div>

              <Button className="w-full cursor-pointer" onClick={handleAddCategory}>+ Add Category</Button>
            </CardContent>
          </Card>

          {/* Add Subcategory */}
          <Card>
            <CardHeader>
              <CardTitle>Add New Post Subcategory</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
            
              <Select 
                value={parentCategory }
                onValueChange={setParentCategory}
              >
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder=" Select parent category"  />
                </SelectTrigger>
                <SelectContent>
                  {categories?.map((category) => (
                 <SelectItem
                      key={category._id}
                      value={category._id} >
                   {category.name}
                      </SelectItem>
                        ))}
                    </SelectContent>
              </Select>

              <div className="grid grid-cols-2 gap-3">

                <Input
                type='text'
                name='subCategory'
                onChange={(e)=>setSubCategory(e.target.value)}
                 placeholder="Enter subcategory name" />

                <Input 
                type='text'
                name='subSlug'
                onChange={(e)=>setSubSlug(e.target.value)}
                placeholder="Enter subcategory slug" />
              </div>

             

              <div className="grid gap-2">
                  <Label htmlFor="desc">Subcategory Description</Label>
                  <RichTextEditor
                    value={subDescription}
                    onChange={setSubDescription}
                  />
                </div>

              <Button className="w-full" onClick={handleSubCategory}>+ Add Subcategory</Button>
            
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="text-center">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-blue-600">{categories?.length}</h2>
                <p className="text-sm text-gray-500">Total Categories</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-blue-600">{subCategories?.length}</h2>
                <p className="text-sm text-gray-500">Total Subcategories</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <Card className="h-90 flex flex-col ">
          <CardHeader>
            <CardTitle>
              <div className="grid space-y-3">
                <h1>All Post Categories & Subcategories</h1>
                <Input placeholder="Search post categories..." />
              </div>
              </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 overflow-y-auto">
          

          {
  categories?.map((category) => (
    <div
      key={category._id}
      className="border rounded-md p-3 flex justify-between items-center"
    >
      <div className="flex gap-4">
      <div>
        <p className="font-medium">{category.name}</p>
        <p className="text-xs text-gray-500">{category.slug}</p>
      </div>

      <Badge variant="secondary">
        {category.subcategories?.length || 0} Subcategories
      </Badge>
      </div>
      <div className="flex gap-2 items-center">
      <FiEdit className="cursor-pointer text-blue-400"/>
      <MdOutlineDeleteOutline className="text-xl cursor-pointer text-red-400"/>
      </div>
     
    </div>
  ))
}  

           

         

           

          </CardContent>
        </Card>
        
      </div>
      
    </div>
  );
};

export default PostCategoryManagement;
