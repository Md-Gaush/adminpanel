import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    brandes : []
}

const brandSlice = createSlice({
   name:"Brand",
   initialState,
   reducers:{
    setBrandes
   }
})