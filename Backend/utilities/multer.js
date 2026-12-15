import multer from 'multer'

const storage = multer.memoryStorage()

const uploadPostImage = multer({storage}).fields([
{name:"postImage",maxCount: 1}
])

const uploadCategoryImage = multer({storage}).fields([
    {name:"categoryImage",maxCount: 1}
    ])

const uploadSubCategoryImage = multer({storage}).fields([
    {name:"subCategoryImage",maxCount: 1}
    ])


const uploadBrandImage = multer({storage}).fields([
    {name:"brandImage",maxCount: 1}
    ])


export  {uploadPostImage }
export {uploadCategoryImage}
export {uploadSubCategoryImage}
export {uploadBrandImage}