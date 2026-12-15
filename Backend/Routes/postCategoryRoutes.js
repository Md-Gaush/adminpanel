
import express from "express" 
import { createPostCategory, createPostSubCategory, getAllPostCategory, getAllPostSubCategory } from "../Controller/postCategoryController.js"

const router = express.Router()

router.post("/create-category",createPostCategory)
router.get("/getAll-category",getAllPostCategory)

//subcategory 
router.post("/create-subcategory",createPostSubCategory)
router.get("/getAll-subCategories",getAllPostSubCategory)

export default router