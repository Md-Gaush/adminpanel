import Brand from "../Models/Brand/brandSchema.js"
import cloudinary from "../utilities/cloudinary.js"
import getDataUri from "../utilities/dataUri.js"

// create Brand
export const createBrand = async(req,res)=>{
    try {
        const {brandName,brandSlug,description} = req.body
        if(!brandName || !brandSlug){
            return res.status(409).json({
             success:false,
             message:"Something Is Missing..."
            })
        };
        const exist = await Brand.findOne({brandSlug})
        if(exist){
            return res.status(409).json({
             success:false,
             message:"Brand Already Exist With This Slug."
            })
        };
      const file = req.files?.brandImage?.[0]
      let brandImage = {}
      if(file){
        const fileUri = getDataUri(file)
        const photoUpload = await cloudinary.uploader.upload(fileUri.content,{folder:"admin/brand"})
        brandImage = {
            url:photoUpload.secure_url,
            public_id:photoUpload.public_id
        } 
      }
  
      const brand = await Brand.create({
        brandName,
        brandSlug,
        description,
        brandImage
      })
   return res.status(200).json({
    success:true,
    message:"Brand Created Successfully.."
   })

    } catch (error) {
        console.log("error dekho ",error)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}

// get All Brand
export const getAllBrand = async(req,res)=>{
    try {
      const brand = await Brand.find()
      return res.status(200).json({
        success:true,
        data:brand
      })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"internal server error"
        })
    }
}

