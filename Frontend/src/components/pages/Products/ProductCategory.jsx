import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Upload } from 'lucide-react'
import React, { useState } from 'react'
import RichTextEditor from '../RichTextEditor'
import { CiSearch } from "react-icons/ci";
import { Badge } from '@/components/ui/badge'
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { useRef } from 'react'
import { MdDeleteForever } from "react-icons/md";
import axios from 'axios'
import toast from 'react-hot-toast'
import { PRODUCTCATEGORY_END_API } from '@/lib/Constant'
import useFetchProductCategory from '@/hook/useFetchProductCategory'
import { useSelector } from 'react-redux'
import useFetchProductSubCategory from '@/hook/useFetchProductSubCategory'

const ProductCategory = () => {
  const {fetch_ProductCategory} = useFetchProductCategory()
  const {fetchSubCategory} = useFetchProductSubCategory()
  const fileRef = useRef()
  const subCategoryFileRef = useRef(null);
 const {productCategories} = useSelector((store)=>store.ProductCategory)
 const {productSubCategories} = useSelector((store)=>store.ProductCategory)

  const [description, setDescription] = useState("");
  const [parentCategory,setParentCategory] = useState("")
  const [subName,setSubName] = useState("")
  const [subSlug,setSubSlug] = useState("")
  const [subCategoryImage,setSubCategoryImage] = useState(null)
  const [subPreview,setSubPreview] = useState(null)


  const [category,setCategory] = useState("")
  const [slug,setSlug] = useState("")
 const [categoryImage,setCategoryImage] = useState(null)
 const [preview, setPreview] = useState(null);
const [isLoading,setIsLoading] = useState(false)

 const handleProducttImageChange = (e) =>{
        const file = e.target.files[0];
        setCategoryImage(file);
        setPreview(URL.createObjectURL(file));
   }

   const handleProductSubCategoryChange = (e)=>{
    const file = e.target.files[0]
    setSubCategoryImage(file);
    setSubPreview(URL.createObjectURL(file));
   }
    
   const handleAddProductCategory = async(e) =>{
    e.preventDefault()
   try {
    const formData = new FormData()
    formData.append("name",category)
    formData.append("slug",slug)
    if(categoryImage){
      formData.append("categoryImage",categoryImage)
    }
    setIsLoading(true)
    const res = await axios.post(`${PRODUCTCATEGORY_END_API}/create_productCategory`,formData)
    toast.success(res?.data?.message)
   
    setCategory("");
    setSlug("");
    setCategoryImage(null);
    setPreview(null);
    fetch_ProductCategory()
   
   } catch (error) {
    console.log("yahi error",error)
    toast.error(error?.response?.data?.message || "Something went wrong");
   }finally{
    setIsLoading(false)
   }

   }

   const handleAddProductSubCategory = async(e)=>{
    e.preventDefault()
 
    try {
      const formData = new FormData()
      formData.append("category",parentCategory)
      formData.append("name",subName)
      formData.append("slug",subSlug)
      formData.append("description",description)
      if(subCategoryImage){
        formData.append("subCategoryImage",subCategoryImage)
      }
      setIsLoading(true)
    const res = await axios.post(`${PRODUCTCATEGORY_END_API}/create_ProductSubCategory`,formData)
    toast.success(res?.data?.message)
    setSubName("")
    setSubSlug("")
    setDescription("")
    setParentCategory("")
    setSubPreview(null)
    setSubCategoryImage(null);
    subCategoryFileRef.current.value = '';
    fetchSubCategory()
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || "Error ho raha hai")
    }finally{
      setIsLoading(false)
    }
   }

   const handleDeleteProductCategory = async(id)=>{
    if(!id) return;
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category and all related subcategories?"
    );
    if (!confirmDelete) return;

     try {
        const res = await axios.delete(`${PRODUCTCATEGORY_END_API}/delete/${id}`)
        toast.success(res?.data?.message)
        fetch_ProductCategory();
        fetchSubCategory();
     } catch (error) {
       toast.error(error?.response?.data?.message)
     }
   }

   const handleDeleteSubCategory = async(id)=>{
    if(!id) return;
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category and all related subcategories?"
    );
    if (!confirmDelete) return;
    try {
      const res = await axios.delete(`${PRODUCTCATEGORY_END_API}/delete_subcategory/${id}`)
      toast.success(res?.data?.message)
      fetchSubCategory();
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
   }


  return (

    <div className='flex flex-col space-y-5 '>
      
      <Card className=''>
        <CardHeader>
         <CardTitle className='text-2xl'>Category Management</CardTitle>
         <CardDescription>
         Create and manage product categories and subcategories
        </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 h-full overflow-hidden ">

      <div className="flex flex-col space-y-5 overflow-y-auto max-h-full">
        {/* Category */}
      <Card>
        <CardHeader>
          <CardTitle className='text-2xl'>Add New Category</CardTitle>
        </CardHeader>
        <hr className='border-0.5 border-gray-400'/>
        <CardContent>

        <form onSubmit={handleAddProductCategory}>
          <div className="flex flex-col gap-6">

            <div className="grid gap-2">
              <Label htmlFor="category">Category Name *</Label>
              <Input
                id="category"
                type="text"
                placeholder="Enter Category Name"
                required
                value={category}
                onChange={(e)=>setCategory(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="slug">Category Slug *</Label>
              <Input
                id="slug"
                type="text"
                placeholder='Enter Category Slug'
                value={slug} 
                onChange={(e)=>setSlug(e.target.value)}
                required />
            </div>

            {/* Image Upload */}
          <div className="bg-white  p-4 rounded-md">
            <div className="flex items-center gap-2 mb-3 font-medium">
              <Upload size={18} />
              <span>Category Image</span>
            </div>
            {
              preview ? (
                  <div className="relative w-full h-90 ">
                  <img
                    src={preview}
                    alt="Category Preview"
                    className="h-full w-full object-contain rounded-md"
                  />
                
                  {/* Delete icon */}
                  <MdDeleteForever
                    onClick={() => {
                      setPreview(null);
                      setCategoryImage(null);
                      fileRef.current.value = null; // 👈 important
                    }}
                    className="text-red-600 text-4xl absolute top-2 right-2
                    cursor-pointer bg-white rounded-full p-1 shadow"
                  />
                </div>
              ) : 
                <>
                <div
                onClick={()=>fileRef.current.click()}
                className="border-2 border-dashed border-gray-400 rounded-md p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50">
                  <Upload size={28} className="mb-2" />
                  <p className="text-sm">Upload featured image</p>
                  <p className="text-sm">PNG, JPG, GIF up to 10 MB</p>
                </div>
                <input 
                ref={fileRef}
                type='file'
                  accept="image/*"
                 
                  onChange={handleProducttImageChange }
                className='hidden '/>
          
              </>
            }

           
          </div>

          <Button
  type="submit"
  disabled={isLoading}
  className="p-5 bg-blue-600 hover:bg-blue-700
  flex items-center justify-center gap-2"
>
  {isLoading && (
    <svg
      className="animate-spin h-5 w-5 text-white"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  )}

  {isLoading ? "Adding..." : "Add Category"}
          </Button>

          </div>
        </form>

        </CardContent>
      </Card>
            {/* Sub_Category */}
      <Card>
        <CardHeader>
          <CardTitle className='text-2xl'>Add New Subcategory</CardTitle>
        </CardHeader>
        <hr className='border-0.5 border-gray-400'/>
        <CardContent>
        <form onSubmit={handleAddProductSubCategory }>
          <div className="flex flex-col gap-6">

          <div className="grid gap-2">
                  <Label htmlFor="brand">Parent Category *</Label>
                  <Select value={parentCategory} onValueChange={setParentCategory}>
  <SelectTrigger className="w-full">
    <SelectValue placeholder="Select Parent Category" />
  </SelectTrigger>

  <SelectContent>
    {productCategories?.map((productCategory) => (
      <SelectItem
      key={String(productCategory._id)}
      value={String(productCategory._id)}
      >
        {productCategory.name}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
           </div>

            <div className="grid gap-2">
                <Label htmlFor="subcategory">Subcategory Name *</Label>
              <Input
               id="subcategory" 
               type="text" 
               name='subName'
               value={subName}
               onChange={(e)=>setSubName(e.target.value)}
               placeholder='Enter Subcategory Name' 
               required />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="sub-slug">Subcategory Slug *</Label>
              <Input
               id="sub-slug" 
               type="text"
               name="subSlug"
               value={subSlug}
               onChange={(e)=>setSubSlug(e.target.value)}
               placeholder='Enter Subcategory Slug' 
               required />
            </div>

            <div className="grid gap-2">
                  <Label htmlFor="desc">Description</Label>
                  <RichTextEditor
                    value={description}
                    onChange={setDescription}
                  />
                </div>

            {/* Image subCategory Upload */}
          <div className="bg-white  p-4 rounded-md">
            <div className="flex items-center gap-2 mb-3 font-medium">
              <Upload size={18} />
              <span>Subcategory Image</span>
            </div>
           
            {
                subPreview ?
               
                <div className='relative h-90 w-full'>
                <img src={subPreview} alt='subImage'  className="h-full w-full object-contain rounded-md"/>
                <MdDeleteForever
                    onClick={() => {
                      setSubPreview(null);
                      setSubCategoryImage(null);
                      subCategoryFileRef.current.value = null; 
                    }}
                    className="text-red-600 text-4xl absolute top-2 right-2
                    cursor-pointer bg-white rounded-full p-1 shadow"
                  />
                </div>
                :
                 <>
                   <div
            onClick={()=>subCategoryFileRef.current.click()}
            className="border-2 border-dashed border-gray-400 rounded-md p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50">
              <Upload size={28} className="mb-2" />
              <p className="text-sm">Upload featured image</p>
              <p className="text-sm">PNG, JPG, GIF up to 10 MB</p>
             
            </div>
                  <input
                   ref={subCategoryFileRef}
                   type='file'
                   className='hidden'
                  
                   accept="image/*"
                  onChange={handleProductSubCategoryChange }
                 />
                </>
              }
           
          </div>

         
           
            
          <Button
            type="submit"
            disabled={isLoading}
            className="p-5 bg-blue-600 hover:bg-blue-700
            flex items-center justify-center gap-2">
           {isLoading && (
             <svg
      className="animate-spin h-5 w-5 text-white"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
               </svg>
                )}
           {isLoading ? "Adding..." : "Add Sub_Category"}
          </Button>

          </div>
        </form>
        </CardContent>
      </Card>

     </div>
       

     <div className="flex flex-col  space-y-3 ">

        <div className='flex items-center justify-center gap-5'>
          <Card className='flex flex-1 h-28'>
            <CardContent>
              <div className='flex  flex-col items-center justify-center'>
                <h1 className='text-2xl  font-bold'>{productCategories?.length}</h1>
                <p>Total Categories</p>
              </div>
            </CardContent>
          </Card>
          <Card className='flex flex-1 h-28'>
            <CardContent>
              <div className='flex  flex-col items-center justify-center'>
              <h1 className='text-2xl  font-bold'>{productSubCategories?.length}</h1>
                <p>Total SubCategories</p>
              </div>
            </CardContent>
          </Card>
        </div>
       
       {/* right-Side */}
       <Card>
         <CardHeader>
          <CardTitle className='text-2xl'>All Categories & Subcategories</CardTitle>
         </CardHeader>
         <CardContent>
          <div className='flex flex-col space-y-4'>
            <div className='relative'>
               <Input placeholder='Enter Here' className='placeholder:text-red-600 pr-5 '/>
               <CiSearch className='absolute top-2 right-3 cursor-pointer text-2xl' />
            </div>
            <div className='h-120 overflow-y-auto border border-gray-300'>

                  {/* body */}
                  <div className='flex flex-col gap-2'>

                  {productCategories?.map((category) => (
  <div
    key={category._id}
    className="border border-red-400 flex flex-col space-y-2"
  >
    {/* CATEGORY */}
    <div className="flex items-center justify-between bg-red-100 p-2">
      <div className="flex items-center gap-2">
        <img
          src={category?.categoryImage?.url}
          alt="image"
          className="h-12 w-12 rounded-xl"
        />
        <p className="text-sm font-medium">{category.name}</p>

        <Badge variant="outline" className="bg-blue-200">
          {
            productSubCategories.filter(
              (sub) => sub.category?._id === category._id
            ).length
          }{" "}
          items
        </Badge>
      </div>

      <div className="flex gap-2">
        <FaRegEdit className="text-xl cursor-pointer" />
        <MdOutlineDeleteOutline className="text-xl cursor-pointer hover:text-red-800" onClick={()=>handleDeleteProductCategory(category._id)} />
      </div>
    </div>

    {/* SUBCATEGORIES */}
    <div className="m-3 flex flex-col gap-2">
      {productSubCategories
        ?.filter((sub) => sub.category?._id === category._id)
        .map((sub) => (
          <div
            key={sub._id}
            className="flex items-center justify-between bg-gray-300 p-2 rounded"
          >
            <div className="flex items-center gap-2">
              <img
                src={sub?.subCategoryImage?.url}
                alt="sub"
                className="h-8 w-8 rounded"
              />
              <p className="text-sm">{sub.name}</p>
            </div>

            <div className="flex gap-2">
              <FaRegEdit className="text-lg cursor-pointer" />
              <MdOutlineDeleteOutline 
              onClick={()=>handleDeleteSubCategory(sub._id)}
              className="text-lg cursor-pointer hover:text-red-600" />
            </div>
          </div>
        ))}
    </div>
  </div>
))}
           

          

          </div>

            </div>
          </div>
         </CardContent>
       </Card>

    </div>
  
      </div>

    </div>
    
  )
}

export default ProductCategory