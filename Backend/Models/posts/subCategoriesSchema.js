import mongoose from "mongoose";

const SubCategorySchema  = new mongoose.Schema({
    category:{
         type:mongoose.Schema.Types.ObjectId,
         ref:"Category",
         required:true
    },
    name:{
        type:String,
        required:true
    },
    slug:{
        type:String,
        lowercase:true,
        unique: true 
    },
    description:{
        type:String,
    },

},{ timestamps: true })

const SubCategory = mongoose.model("SubCategory",SubCategorySchema)

export default SubCategory 