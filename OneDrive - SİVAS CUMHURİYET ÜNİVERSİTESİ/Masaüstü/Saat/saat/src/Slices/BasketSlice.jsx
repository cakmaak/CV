import { createSlice,createAsyncThunk } from '@reduxjs/toolkit';
import  axios  from "axios";
import { useState } from 'react';








const initialState = {
  basket: [],
  loading:false,
  basketitem:[]

  
};

export const takeorder=createAsyncThunk(
  "takeorder",
  async(thunkAPI) => {
    try {
      const response=await axios.post("http://localhost:8080/saatciapo/createorder",

        {},
        {

          headers:{ Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWttYWt5dXN1ZjQ1NUBnbWFpbC5jb20iLCJpYXQiOjE3NTQ4MzU2NjcsImV4cCI6MTc1NDg3MTY2N30.vpJkydelqoBfndBFAmKAtIVopZPPN-_Cm-VNPzkgzsQ `
        }
      }
      );
      return response.data;
      
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data || "Hata oluştu");
      
    }
    
  }
)




export const setQuantity = createAsyncThunk(
  "basket/setQuantity",
  async ({ basketItemId, newQuantity }, thunkAPI) => {
    try {
      const response = await axios.put(
        `http://localhost:8080/saatciapo/basketitem/setquantity/${basketItemId}`,
        null,
        {
          params: { newquantity: newQuantity },
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWttYWt5dXN1ZjQ1NUBnbWFpbC5jb20iLCJpYXQiOjE3NTQ4MzI3NTAsImV4cCI6MTc1NDg2ODc1MH0.ayAejEl_VKl1T6FUaHOCiAwMFXd0PojuAK-Omtl9pW8`
          }
        }
      );
      
      thunkAPI.dispatch(getbasketitem());
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data || "Hata oluştu");
    }
  }
);

export const getbasketitem=createAsyncThunk(
  "getbasketitem",
  async(thunkAPI)=>{
    try {
      const response=await axios.get(
        "http://localhost:8080/saatciapo/getbasketitem",
        {
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWttYWt5dXN1ZjQ1NUBnbWFpbC5jb20iLCJpYXQiOjE3NTQ4MzI3NTAsImV4cCI6MTc1NDg2ODc1MH0.ayAejEl_VKl1T6FUaHOCiAwMFXd0PojuAK-Omtl9pW8`
          }
           }
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data || "Hata oluştu");
    }
  }
);



      


export const addToBasket = createAsyncThunk(
  "basket/addToBasket",
  async ({ productid, quantity }, thunkAPI) => {
    try {
      

      const response = await axios.post(
        "http://localhost:8080/saatciapo/addtobasket",
        {
          productid,
          quantity
        },
        {
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWttYWt5dXN1ZjQ1NUBnbWFpbC5jb20iLCJpYXQiOjE3NTQ4MzI3NTAsImV4cCI6MTc1NDg2ODc1MH0.ayAejEl_VKl1T6FUaHOCiAwMFXd0PojuAK-Omtl9pW8`
          }
        }
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data || "Hata oluştu");
    }
  }
);



const BasketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addtoBasket: (state, action) => {
      const findProduct = state.products.find(
        (product) => product.id === action.payload.id
      );

      if (findProduct){
        // varsa bir şey yapmıyoruz (veya quantity artırılabilir)
      } else {
        state.products = [...state.products, action.payload];
        
      }
    }
  },extraReducers:(builder)=>{
    builder.addCase(addToBasket.fulfilled,(state,action)=>{
      state.basket=action.payload
      state.loading=true;
      
    })

    builder.addCase(addToBasket.rejected,(state)=>{
      state.loading=false;
    })

    builder.addCase(getbasketitem.fulfilled,(state,action)=>{
      state.basketitem=action.payload;
    })
    builder.addCase(getbasketitem.rejected,(state)=>{
      state.loading=false
    })

     builder.addCase(getbasketitem.pending, (state) => {
    state.loading = true;
  });

  builder.addCase(setQuantity.fulfilled)


   
  }

  
} 



);

export const { addtoBasket } = BasketSlice.actions;
export default BasketSlice.reducer;
