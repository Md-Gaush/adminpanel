import { PRODUCTCATEGORY_END_API } from '@/lib/Constant'
import { setProductSubCategories } from '@/redux/productCategorySlice'
import axios from 'axios'
import React, { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'

const useFetchProductSubCategory = () => {
    const dispatch = useDispatch()
     const fetchSubCategory = async()=>{
        try {
            const res = await axios.get(`${PRODUCTCATEGORY_END_API}/getAll_productSubCategory`)
           dispatch(setProductSubCategories(res?.data?.data))
        } catch (error) {
            toast.error(error?.response?.data?.message)
        }
     }
     useEffect(()=>{
      fetchSubCategory()
     },[])
     return {fetchSubCategory}
}

export default useFetchProductSubCategory
