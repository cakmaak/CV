import { createSlice,createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


const initialState = {
    token:[]
    state:false;
    

}

export const gettoken= createAsyncThunk(
    "gettoken",
    async ({email,password,isim,soyisim,telno},thunkApi) => {
        try {
            const response=await axios.post("http://localhost:8080/saatciapo/user/saveuser",
                {
                    email,
                    password,
                    isim,
                    soyisim,
                    telno
                },

               

            )
            
            
            
            return "Hoşgeldiniz giriş yaparak alışverişinizi yapabilirsiniz"

            
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data || "Hata oluştu");
            


    
    }
}
)

export const login=createAsyncThunk(
    async ({email,password},thunkAPI) => {
        try {
            const response=await axios.post("http://localhost:8080/saatciapo/user/login",
                {
                    email,
                    password
                },
                 { responseType: "text" }

            )
            const token=await response.data
            sessionStorage.setItem("token",token)

            return token


            
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data || "Hata oluştu");
            
        }
        
    }
)



