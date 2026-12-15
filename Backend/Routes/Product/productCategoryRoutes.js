import express from 'express'
import { create_Product_SubCategory, createProductCategory, deleteProductCategory, deleteSubCategory, getAll_SubCategory, getAllProductCategory} from '../../Controller/productCategoryController.js'
import { uploadCategoryImage, uploadSubCategoryImage } from '../../utilities/multer.js'

const router = express.Router()

router.post("/create_productCategory",uploadCategoryImage,createProductCategory)
router.get("/get_All_productCategory",getAllProductCategory)

router.delete("/delete/:id",deleteProductCategory)

//sub_category
router.post("/create_ProductSubCategory",uploadSubCategoryImage,create_Product_SubCategory)
router.get("/getAll_productSubCategory",getAll_SubCategory)
router.delete("/delete_subcategory/:id",deleteSubCategory)



export default router