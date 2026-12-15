import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const url = process.env.MONN_URL

export const CONN_DB = async() =>{
    try {
        if(!url) {
            throw new Error("MONGO_URL is not defined in environment variables")
        }
       await mongoose.connect(url)
       console.log("DB Connected Successfully")
    } catch (error) {
        console.log("DB Connection error",error.errmsg)
    }
     
}