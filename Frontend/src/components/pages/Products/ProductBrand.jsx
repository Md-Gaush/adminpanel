import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Loader2, Upload } from 'lucide-react'
import React, { useRef, useState } from 'react'
import RichTextEditor from '../RichTextEditor'
import { CiSearch } from "react-icons/ci";
import { Badge } from '@/components/ui/badge'
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteForever, MdOutlineDeleteOutline } from "react-icons/md";
import toast from 'react-hot-toast'
import axios from 'axios'
import { BRAND_END_API } from '@/lib/Constant'

const ProductBrand = () => {
    const imageRef = useRef(null)

  const [description, setDescription] = useState("");
  const [brandName,setBrandName] = useState("");
  const [brandSlug,setBrandSlug] = useState("");
  const [barndImage,setBrandImage] = useState(null);
  const [preview,setPreview] = useState(null)
  const [isLoading,setIsLoading] = useState(false)

  const handleImage = (e) =>{
    const file = e.target.files[0]
    setBrandImage(file)
    setPreview(URL.createObjectURL(file))
    }

    const handleAddBrand = async(e)=>{
      e.preventDefault();
     try {
      const formData = new FormData()
      formData.append("brandName",brandName)
      formData.append("brandSlug",brandSlug)
      formData.append("description",description)
      if(barndImage){
        formData.append("brandImage",barndImage)
      }
      setIsLoading(true)
      const res = await axios.post(`${BRAND_END_API}/create_brand`,formData)
      toast.success(res?.data?.message)
      setBrandName("");
      setBrandSlug("");
      setDescription("");
      setBrandImage(null);
      setPreview(null);
      if( imageRef.current)
      imageRef.current.value = ""
     } catch (error) {
      console.log("yaha error dekhna hai",error)
      toast.error(error?.response?.data?.message || "Brand Not Created...")
     }finally{
      setIsLoading(false)
     }
    }

  

  return (
    <div className='flex flex-col space-y-5 '>
      
      <Card className=''>
        <CardHeader>
         <CardTitle className='text-2xl'>Brand Management</CardTitle>
         <CardDescription>
         Create and manage product brands
        </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 h-full overflow-hidden ">
      <div className="flex flex-col space-y-5 overflow-y-auto max-h-full">

      <Card>
        <CardHeader>
          <CardTitle className='text-2xl'>Add New Brand</CardTitle>
        </CardHeader>
        <hr className='border-0.5 border-gray-400'/>
        <CardContent>
        <form onSubmit={handleAddBrand}>
          <div className="flex flex-col gap-6">

            <div className="grid gap-2">
              <Label htmlFor="category">Brand Name *</Label>
              <Input
                id="category"
                type="text"
                value={brandName}
                placeholder="Enter Brand Name"
                onChange={(e)=>setBrandName(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="slug">Brand Slug *</Label>
              <Input 
              id="slug" 
              type="text" 
              value={brandSlug}
              placeholder='Brand-Slug'
              onChange={(e)=>setBrandSlug(e.target.value)} 
              required />
            </div>

            <div className="grid gap-2">
                  <Label htmlFor="desc">Description</Label>
                  <RichTextEditor
                    value={description}
                    onChange={setDescription}
                  />
                </div>

            {/* Image Upload */}
          <div className="bg-white  p-4 rounded-md">
            <div className="flex items-center gap-2 mb-3 font-medium">
              <Upload size={18} />
              <span>Brand Image</span>
            </div>
            {
              preview ? <div className="relative w-full h-90 ">
              <img
                src={preview}
                alt="Category Preview"
                className="h-full w-full object-contain rounded-md"
              />
            
              {/* Delete icon */}
              <MdDeleteForever
                onClick={() => {
                  setPreview(null);
                  setBrandImage(null)
                  if (imageRef.current) {
                    imageRef.current.value = "";
                  }// 👈 important
                }}
                className="text-red-600 text-4xl absolute top-2 right-2
                cursor-pointer bg-white rounded-full p-1 shadow"
              />
            </div>
               : <>
                <div
              onClick={() => imageRef.current.click()}
              className="border-2 border-dashed border-gray-400 rounded-md p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50">
                <Upload size={28} className="mb-2" />
                <p className="text-sm">Upload featured image</p>
                <p className="text-sm">PNG, JPG, GIF up to 10 MB</p>
              </div>
              <input 
              ref= {imageRef}
              type='file'
              accept='image/*'
              onChange={handleImage}
              className='hidden'
              /></>
            }

           
          </div>


        <Button 
          disabled={isLoading}
          className='p-8 text-xl bg-blue-600 hover:bg-blue-700 cursor-pointer'>
          {isLoading ? <Loader2 className="animate-spin" /> : "Add Brand"}
        </Button>

          </div>
        </form>
        </CardContent>
      </Card>
   
     </div>
       

     <div className="flex flex-col  space-y-3 ">

     
       
       <Card>
         <CardHeader>
          <CardTitle className='text-2xl'>All Brands</CardTitle>
         </CardHeader>
         <CardContent>
          <div className='flex flex-col space-y-4'>
            <div className='relative'>
               <Input placeholder='Enter Here' className='placeholder:text-red-600 pr-5 p-6'/>
               <CiSearch className='absolute top-3 right-5 cursor-pointer text-2xl' />
            </div>
            <div className='h-25 overflow-y-auto '>

                  {/* body */}
           <div className='flex flex-col gap-2'>
            <div className='border border-gray-300 flex flex-col space-y-2' >

            
              <div className='flex items-center justify-between bg-gray-100 p-5 '>
               <div className='flex items-center gap-2 mx-1'>
                <img src='https://i.pinimg.com/originals/db/b7/96/dbb796f78a0faec5f4ad7ca48ff35482.png' alt='image' className='h-12 w-12 rounded-xl'/>
                <p className='text-sm'>Adults 50+</p>
                <Badge variant="outline" className='bg-blue-100'>2 items</Badge>
               </div>
            <div className='flex items-center justify-center gap-2 mr-2'>
            <FaRegEdit className='text-2xl cursor-pointer' />
            <MdOutlineDeleteOutline className='text-2xl cursor-pointer' />
            </div>
              </div>
             
            </div>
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

export default ProductBrand