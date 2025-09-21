import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
export const fetchProduct=createAsyncThunk(
    'product',async()=>{
        const response=await fetch('https://fakestoreapi.com/products')
        const data=await response.json()
        return data;
    }
)
const initialState={
    data:null,
    status:"idle"
}
const apiSlice=createSlice({
    name:"apislice",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchProduct.pending,(state)=>{
            state.status="loading"
        }).addCase(fetchProduct.fulfilled,(state,action)=>{
            state.status="fulfilled",
            state.data=action.payload
        }).addCase(fetchProduct.rejected,(state)=>
        {
            state.status="failed"
        });
    }

})
export default apiSlice.reducer