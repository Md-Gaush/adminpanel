import express from 'express'
import { createPost, getAllPost } from '../Controller/postController.js'
import { uploadPostImage } from '../utilities/multer.js'
//import uploadPostImage from '../utilities/multer.js'

const router = express.Router()

router.post('/create-post',uploadPostImage,createPost)
router.get("/getAll-posts",getAllPost)

export default router