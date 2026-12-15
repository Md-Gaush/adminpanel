import Category from "../Models/posts/categorySchema.js";
import SubCategory from "../Models/posts/subCategoriesSchema.js";

// create category
export const createPostCategory = async(req,res)=>{
    try {
        const {name,slug,description} = req.body
     if(!name || !slug){
       return res.status(400).json({
        success:false,
        message:"Name and Slug are required",
        success:true
       })
     };
     const existing = await Category.findOne({slug})
     if(existing){
        return res.status(409).json({
            success:false,
            message:"Slug already exists",
        });
     }

     const category = await Category.create({
        name,slug,description
     });

     return res.status(201).json({
        success:true,
        message:"Category create successfully",
        data:category
     })

    } catch (error) {
        console.error("Create Category Error:", error);
        res.status(500).json({
          success: false,
          message: "Server error",
        });
      
    }
}

// get all category
export const getAllPostCategory = async (req,res)=>{
  try {
    const category = await Category.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success:true,
      data:category
    })
  } catch (error) {
    console.error("Create Category Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
 
}


// create post sub-category
export const createPostSubCategory = async(req,res)=>{
  try {
    const {
      parentCategory,
      subCategory,
      subSlug,
      subDescription,
    } = req.body;

    if(!parentCategory || !subCategory || !subSlug){
      return res.status(400).json({
        success:false,
        message: "Parent category, name and slug are required",
      })
    };
    const category = await Category.findById(parentCategory)
    if(!category){
      return res.status(400).json({
        success:false,
        message:"Parent Category not Found"
      })
    }

    const slugExitsing = await SubCategory.findOne({
      slug: subSlug.toLowerCase(),
    })
    if(slugExitsing){
      return res.status(400).json({
        success:false,
        message:"SubCategory already exists"
      })
    }

    const newSubCategory = await SubCategory.create({
      category:parentCategory,
      name: subCategory,
      slug: subSlug.toLowerCase(),
      description: subDescription,
    }) 
   return res.status(201).json({
    success:true,
    message:"SubCategory created successfully",
    data:newSubCategory
   })

  } catch (error) {
   return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

// get All Sub-Category
export const getAllPostSubCategory = async(req,res)=>{
  try {
    const subCategories = await SubCategory.find({})
    return res.status(201).json({
       success :true,
      data:subCategories
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}