import Post from "../Models/posts/postSchema.js";
import cloudinary from "../utilities/cloudinary.js";
import getDataUri from "../utilities/dataUri.js";

 // create post
export const createPost = async(req,res)=>{
    try {
        const {title,slug,description,category,tag,status,seoTitle,seoDescription} = req.body;
        if(!title || !slug || !category || !description || !tag){
            return res.status(409).json({
                success:false,
                message:"Something is missing..."
            })
        };
        const existPost = await Post.findOne({ slug, category })
        if(existPost){
            return res.status(409).json({
                success:false,
               message: "Post with this title, slug and tag already exists"
            })
        };
      const photoFile = req.files?.postImage?.[0]
   
      let postImage = {};
      if(photoFile){
        const photoUri = getDataUri(photoFile)
        const photoUpload = await cloudinary.uploader.upload(photoUri.content,{
            folder:"admin"
        })
        postImage = {
          url: photoUpload.secure_url,
          public_id:photoUpload.public_id
        }
      }
     
      const post = await Post.create({
        title,
        slug,
        description,
        category,
        postImage,
        tag,
        status,
        seoTitle,
        seoDescription
      })

      return res.status(201).json({
        success:true,
        message:"Post Created Successfully...",

      })

    } catch (error) {
        console.log("ye error dekho ",error)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}


// getAll Post 
 export const getAllPost = async(req,res)=>{
    try {
        const allPosts = await Post.find().sort({ createdAt: -1 }) .populate("category");
        return res.status(200).json({
            success:true,
            data:allPosts
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
 }

