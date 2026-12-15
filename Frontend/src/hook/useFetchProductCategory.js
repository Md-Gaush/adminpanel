import { PRODUCTCATEGORY_END_API } from "@/lib/Constant"
import { setProductCategories } from "@/redux/productCategorySlice"
import axios from "axios"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { useDispatch } from "react-redux"


const useFetchProductCategory = () => {
    const dispatch = useDispatch()
   const fetch_ProductCategory = async()=>{
    try {
        const res = await axios.get(`${PRODUCTCATEGORY_END_API}/get_All_productCategory`)
      
        dispatch(setProductCategories(res?.data?.data))
    } catch (error) {
        console.log(error)
        toast.error(
            error?.response?.data?.message || "Fetching Product_Category Error"
          )
    }
   }
   useEffect(()=>{
       fetch_ProductCategory()
   },[])
    return {fetch_ProductCategory}
  }  

export default useFetchProductCategory
