import mongoose from 'mongoose'

const CategorySchema = new mongoose.Schema({
    name:{
        type:String,
        unique:true,
        required:true
    },
    slug:{
        type:String,
        lowercase: true,
        unique: true
    },
    description:{
        type: String,
    },
   
}, { timestamps: true });

const Category  = mongoose.model("Category",CategorySchema)

export default Category
