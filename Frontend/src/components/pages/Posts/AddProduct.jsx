import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FaTags } from "react-icons/fa";
import React, { useRef, useState } from "react";
import {  EyeIcon, Settings, Upload } from "lucide-react";
import { Label } from "@/components/ui/label";
import RichTextEditor from "../RichTextEditor";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSelector } from "react-redux";
import { MdOutlineDelete } from "react-icons/md";
import useFetchCategory from "@/hook/useFetchCategory";
import toast from "react-hot-toast";
import axios from "axios";
import { POSTCREATE_END_API } from "@/lib/Constant";


const AddProduct = () => {
 
  const { fetchCategory } = useFetchCategory();
  const {categories} = useSelector((store)=>store.Categories)
  console.log("select k liye",categories)

  const fileRef = useRef(null)

  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("draft")
  const [category,setCategory] = useState("")
  const [title,setTitle] = useState("")
  const [slug,setSlug] = useState("")
  const [tag,setTag] = useState("")
  const [postImage,setPostImage] = useState(null)
  const [seoTitle,setSeoTitle] = useState("")
  const [ seoDescription, setSeoDescription] = useState("")
  const [isLoading,setIsLoading] = useState(false)

  const resetForm = () => {
    setTitle("");
    setSlug("");
    setDescription("");
    setCategory("");
    setTag("");
    setStatus("draft");
    setSeoTitle("");
    setSeoDescription("");
    setPostImage(null);
  };

  const handleInputs = async()=>{
   
   try {
      const formData = new FormData()
      formData.append("title", title);
      formData.append("slug", slug);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("tag", tag);
      formData.append("status", status);
      formData.append("seoTitle", seoTitle);
      formData.append("seoDescription", seoDescription);
      if (postImage) {
        formData.append("postImage", postImage);
      }
      setIsLoading(true)
    const res = await axios.post(`${POSTCREATE_END_API}/create-post`, formData)
    toast.success(res?.data?.message)
    resetForm();
    if (fileRef.current) {
      fileRef.current.value = ""; 
    }
   } catch (error) {
    toast.error(error?.response?.data?.message)
   }finally{
    setIsLoading(false)
   }
  }

  return (
    <>
      <div className="flex flex-col space-y-2">

        <Card className="border-b-2 border-black">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl">Add New Blog Post</CardTitle>
              <CardDescription className="text-xs text-black">
                Manage your blog content and SEO settings
              </CardDescription>
            </div>

           
            {
              status === "published" ?  <Button className="bg-blue-500 hover:bg-blue-600 cursor-pointer">
              Publish
            </Button> :  <Button className="bg-amber-500 hover:bg-amber-600 cursor-pointer">
              Save Draft
            </Button>
            }
          </CardHeader>
        </Card>

        <div className=" flex gap-5 mx-5">
          <div className="w-[70%]  flex flex-col space-y-5 ">
            <div className="bg-white border-1 border-black">
              <div className="flex flex-col space-y-5 m-5 ">
                <h1 className="text-2xl font-semibold ">Basic Information</h1>

                <Input
                  type="text"
                  name='title'
                  value={title}
                  onChange={(e)=>setTitle(e.target.value)}
                  placeholder="Enter Blog Title"
                  className="border border-black"
                />

                <div className="flex flex-col">
                  <h1 className="text-sm">Slug / URL</h1>
                  <Input
                   type='text'
                   name='slug'
                   value={slug}
                   onChange={(e)=>setSlug(e.target.value)}
                  className="border border-black" />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="desc">Description</Label>
                  <RichTextEditor
                    value={description}
                    onChange={setDescription}
                  />
                </div>

              </div>
            </div>

            <div className="bg-white border-1 border-black">
              <div className="flex flex-col space-y-5 m-5 ">
                <h1 className="text-2xl font-semibold "># Category & Tags</h1>

                <Select value={category} onValueChange={setCategory}>
  <SelectTrigger className="w-full">
    <SelectValue placeholder="Select parent category" />
  </SelectTrigger>

  <SelectContent>
  {categories?.map((cat) => (
    <SelectItem key={cat._id} value={cat._id}>
      {cat.name}
    </SelectItem>
  ))}
</SelectContent>
</Select>


                <div className="flex items-center gap-3">
                  <Input
                    className="border border-black"
                    type="text"
                    name='tag'
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    placeholder="Add Tags"
                  />
                  <FaTags className="text-4xl  text-blue-600" />
                </div>
              </div>
            </div>
          </div>
          <div className=" flex flex-col space-y-3  ">

            <div className="bg-white border border-black p-2">
              {/* Header */}

              <div className="flex items-center gap-2 mb-3 font-medium ">
                <Upload size={18} />
                <span>Featured Image</span>
              </div>

              {/* Upload Box */}
              <div 
              onClick={()=>fileRef.current.click()}
              className="border-2 border-dashed border-gray-400 rounded-md p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 ">
                <Upload size={28} className="mb-2" />
                <p className="text-sm">Upload featured image</p>
              </div>
              <input
                 ref={fileRef}
                 type="file"
                 name="postImage"
                 accept="image/*"
                 className="hidden"
                 onChange={(e) => {
                 const file = e.target.files[0]
                 setPostImage(file)
                 console.log("selected image", file)
               }}/>
             {postImage && (
  <div className="relative inline-block mt-3">
    <img
      src={URL.createObjectURL(postImage)}
      alt="preview"
      className="h-32 w-32 rounded object-cover"
    />

    <MdOutlineDelete
      onClick={() => setPostImage(null)}
      className="absolute top-1 right-1 text-red-600 text-2xl
                 cursor-pointer bg-white rounded-full p-1 shadow"
    />
  </div>
                 )}
            </div>
    
            <div className="bg-white border border-black p-3">
              {/* Header */}
              <div className="flex items-center gap-2 mb-3 font-medium ">
                <Settings size={18} />
                <span>SEO Settings</span>
              </div>
              <div className="flex flex-col gap-2">
               <Input
                type='text'
               name='seoTitle'
               value={seoTitle}
               onChange={(e)=>setSeoTitle(e.target.value)}
               placeholder='SEO Title'
                className='border border-black'/>
               <textarea
               placeholder="SEO Description"
               name='seoDescription'
               value={seoDescription}
               onChange={(e)=>setSeoDescription(e.target.value)}
               className="border border-black p-2 rounded-md w-full h-24"
                  
               ></textarea>
              </div>
            </div>

            <div className="bg-white border border-black p-3">
              {/* Header */}
              <div className="flex items-center gap-2 mb-2 font-medium ">
                <EyeIcon size={18} />
                <span>Status</span>
              </div>

                <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className='w-full'>
                <SelectValue   />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                </SelectContent>
                </Select>
             
            </div>

          </div>
        </div>

        <div className="border border-black flex justify-end mx-5 bg-white rounded-xl">
        <Button
  onClick={handleInputs}
  disabled={isLoading}
  className="bg-blue-400 hover:bg-blue-700 mt-5 mb-5 p-5 mx-5 flex items-center gap-2 cursor-pointer"
>
  {isLoading ? (
    <>
      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      Publishing...
    </>
  ) : (
    "Publish Post"
  )}
</Button>
        </div>

      </div>
    </>
  );
};

export default AddProduct;
