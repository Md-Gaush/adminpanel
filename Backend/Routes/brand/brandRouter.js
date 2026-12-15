import express from 'express'
import { uploadBrandImage } from '../../utilities/multer.js'
import { createBrand } from '../../Controller/brandController.js'

const router = express.Router()

router.post('/create_brand',uploadBrandImage,createBrand)


export default router;