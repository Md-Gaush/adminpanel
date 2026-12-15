import mongoose from 'mongoose'

const productCategorySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    slug:{
        type:String,
        lowercase:true,
        unique: true ,
        required:true
    },
    categoryImage:{
        url:String,
        public_id:String,
   }
},{ timestamps: true })

const productCategory = mongoose.model("productCategory",productCategorySchema)

export default productCategory
