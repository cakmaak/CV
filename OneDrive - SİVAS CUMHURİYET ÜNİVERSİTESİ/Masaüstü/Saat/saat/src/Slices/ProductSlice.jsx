import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


const initialState = {
  value: 0,
  products:[],
  loading:true,
  selectedProduct:{}
}







export const getAllProducts=createAsyncThunk("getAllProducts",async()=>{
    //const response = await axios.get(`${baseurl}/products`)
    const response=await axios.get("http://localhost:8080/saatciapo/product/getallproduct")
    
    return response.data
})

export const ProductSlice = createSlice({
    name:"product",
    initialState,
    reducers :
    {

        setselectedproduct:(state,action)=>{
            state.selectedProduct=action.payload
        }

    },
    extraReducers: (builder)=> {
         builder.addCase(getAllProducts.pending,(state)=>{
            state.loading=true;
        })

        builder.addCase(getAllProducts.fulfilled,(state,action)=>{
            state.loading=false
            state.products=action.payload
            console.log(state.products);
            
        })
        
        

    }

})

export const {setselectedproduct} = ProductSlice.actions
export default ProductSlice.reducer;