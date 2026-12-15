import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    productCategories : [],
    productSubCategories:[]
}

const productCategorySlice = createSlice({
    name:"ProductCategory",
    initialState,
    reducers:{
        setProductCategories:(state,action)=>{
            state.productCategories = action.payload
        },
        setProductSubCategories:(state,action)=>{
            state.productSubCategories = action.payload
        }
    }
})

export const {setProductCategories,setProductSubCategories} = productCategorySlice.actions;
export default productCategorySlice.reducer