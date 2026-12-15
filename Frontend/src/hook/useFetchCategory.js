import { useEffect } from "react"
import { useDispatch } from "react-redux"
import axios from "axios"
import { toast } from "react-hot-toast"
import { setCategories } from "@/redux/categorySlice"
import { POSTCATEGORY_END_API } from "@/lib/Constant"


const useFetchCategory = () => {
  const dispatch = useDispatch()

  const fetchCategory = async () => {
    try {
      const res = await axios.get(
        `${POSTCATEGORY_END_API}/getAll-category`
      )

      dispatch(setCategories(res?.data?.data))
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Fetching Category Error"
      )
    }
  }

  useEffect(() => {
    fetchCategory()
  }, [])
  
  return { fetchCategory };
}

export default useFetchCategory