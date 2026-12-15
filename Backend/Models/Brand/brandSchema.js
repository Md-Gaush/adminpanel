import mongoose from 'mongoose'

const brandSchema = new mongoose.Schema({
    brandName:{
        type:String,
        required:true
    },
    brandSlug:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    barndImage:{
     url:String,
     public_id:String
    }
})

const Brand = mongoose.model("Brand",brandSchema)

export default Brand;