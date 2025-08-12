import { configureStore } from '@reduxjs/toolkit'
import ProductReducer from './Slices/ProductSlice'
import BasketReducer from './Slices/BasketSlice'

export const store = configureStore({
  reducer: {
    product:ProductReducer,
    basket:BasketReducer
  },
})