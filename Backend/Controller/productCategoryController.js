import productSubCategory from "../Models/products/Product_SubCategory.js";
import productCategory from "../Models/products/ProductCategorySchema.js";
import cloudinary from "../utilities/cloudinary.js";
import getDataUri from "../utilities/dataUri.js";

// create product_category
export const createProductCategory = async(req,res)=>{
    try {
        const {name,slug} = req.body
        if(!name || !slug){
            return res.status(409).json({
                success:false,
                message:"Something is missing..."
            })
        };
        const exitsCategory = await productCategory.findOne({slug})
        if(exitsCategory){
          return res.status(409).json({
            success:false,
            message:"Already with this Slug"
          })
        }
      const file = req.files?.categoryImage?.[0];
         let categoryImage = {};
         if(file){
          const fileUri = getDataUri(file)
          const productImageUpload = await cloudinary.uploader.upload(fileUri.content,{folder:"admin"})
          categoryImage = {
            url : productImageUpload.secure_url,
            public_id : productImageUpload.public_id
          }
        }
      const product_Category = await productCategory.create({
        name,
        slug,
        categoryImage
      })

        return res.status(201).json({
            success : true,
            message : "Category Create Successfully... ",
            data:product_Category
        })
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}

// get All product_Category
export const getAllProductCategory = async(req,res)=>{
  try {
    const get_All_ProductCategory = await productCategory.find().sort({ createdAt: -1 });
    return res.status(201).json({
      success:true,
      data:get_All_ProductCategory
    })
  } catch (error) {
    return res.status(500).json({
     success:false,
     message:"Internal Server Error" 
    })
  }
}

// create ProductSub_Category
export const create_Product_SubCategory = async(req,res)=>{
  try {
    const {category,name,slug,description} = req.body;
    
    if(!category || !slug || !name) {
      return res.status(409).json({
        success:false,
        message:"Something Is Missing..."
      })
    };
    const existing = await productSubCategory.findOne({slug})
    if(existing){
      return res.status(409).json({
        success:false,
        message:"Already Sub_Category with this Slug"
      })
    }
      const file = req.files?.subCategoryImage?.[0]
      let subCategoryImage = {};
      if(file){
        const fileUri = getDataUri(file);
        const photoUpload = await cloudinary.uploader.upload(fileUri.content,{folder:"admin"})
        subCategoryImage = {
          url:photoUpload.secure_url,
          public_id:photoUpload.public_id
        }
      }
    const product_SubCategory = await productSubCategory.create({
      category,
      name,
      slug,
      description,
      subCategoryImage
    })
    return res.status(201).json({
      success:true,
      message:"Sub_Category Create Successfully...",
    })
  } catch (error) {
   
    return res.status(500).json({
      
      success:false,
      message:"Internal Server Error"
    })
    
  }
}

// get All ProductSub_Category
export const getAll_SubCategory = async(req,res)=>{
  try {
    const product_subCategory = await productSubCategory.find().populate("category").sort({ createdAt: -1 })
    return res.status(201).json({
      success:true,
      data:product_subCategory
    })
  } catch (error) {
    return res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })
  }
}

// delete category
export const deleteProductCategory = async(req,res)=>{
  try {
    const { id } = req.params;
     // find category first
     const category = await productCategory.findById(id)
     if(!category){
      return res.status(409).json({
        success:true,
        message:"Category not found"
      })
     };
     if(category.categoryImage?.public_id){
       await cloudinary.uploader.destroy(category?.categoryImage?.public_id)
     }
     const subCategories = await productSubCategory.find({category:id})
     for(const sub of subCategories){
      if(sub.subCategoryImage?.public_id){
        cloudinary.uploader.destroy(sub.subCategoryImage?.public_id)
      }
     }
     await productSubCategory.deleteMany({category:id})
     await productCategory.findByIdAndDelete(id)

     return res.status(200).json({
      success: true,
      message: "Category & related SubCategories deleted successfully",
     })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

// delete subCAtegory
export const deleteSubCategory = async(req,res)=>{
  try {
    const {id} = req.params;
        const SubCategory = await productSubCategory.findById(id)
        if(SubCategory?.subCategoryImage?.public_id){
          cloudinary.uploader.destroy(SubCategory?.subCategoryImage?.public_id)
        }
        await productSubCategory.findByIdAndDelete(id)
        return res.status(201).json({
          success:true,
          message: "SubCategory deleted successfully",
        })
  } catch (error) {
    return res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })
  }
}