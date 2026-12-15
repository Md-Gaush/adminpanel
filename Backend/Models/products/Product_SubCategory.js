import mongoose from 'mongoose'

const productSubCategorySchema = new mongoose.Schema({
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"productCategory",
        required:true
    },
    name:{
        type:String,
        required:true,
    },
    slug:{
        type:String,
        lowercase:true,
        unique: true ,
        required:true
    },
    description:{
        type:String,
    },
    subCategoryImage:{
        url:String,
        public_id:String,
      
      }
})

const  productSubCategory = mongoose.model("productSubCategory",productSubCategorySchema)

export default productSubCategory