import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Product from '../components/Product'
import ProductDetails from '../components/ProductDetails'
import Home from '../pages/Home'
import Basket from '../components/Basket'
import Login from '../components/Login'

function RouterConfig() {
  return (
    <Routes >
        <Route path='/' element={<Home> </Home>} ></Route>
        <Route path='/product-details/:id' element={<ProductDetails></ProductDetails>} ></Route>
        <Route path='/Sepet' element={<Basket></Basket>}></Route>
        <Route path='/login' element={<Login></Login>}  ></Route>
    </Routes>
  )
}

export default RouterConfig
