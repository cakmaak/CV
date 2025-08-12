import React from 'react';

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PhoneIcon from '@mui/icons-material/Phone';
import SearchIcon from '@mui/icons-material/Search';
import '../css/header.css'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EmailIcon from '@mui/icons-material/Email';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate=useNavigate()

  return (
    <div>
       <img onClick={()=>navigate("/")}  className='logo' src="src/images/logoo.png" alt="" />
      <div className='header'>
      <div className="titles">
    <h1 className="ilk">Raport</h1>
    <h1 className="iki">Designs</h1>
    <h1 className="uc">Rocusts</h1>
    <h1 className="dort">Desircty</h1>
  </div>
  <ShoppingCartIcon onClick={()=>navigate("/Sepet")} className="sepet" />
  <AccountCircleIcon className='profil' ></AccountCircleIcon>
  <EmailIcon  className='cont' ></EmailIcon>
   
     
    










      </div>

      


    </div>
    
   
  )
}

export default Header
