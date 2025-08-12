import React from 'react'
import '../css/login.css';

function Login() {
  return (
    <div className="login-page">
      <div className="login-container">
        <img 
          src="https://res.cloudinary.com/diyibvvua/image/upload/v1755035150/logoo_znpakm.png" 
          alt="Logo"
          className="logo"
        />
        <form className="login-form">
          <input type="text" placeholder="Kullanıcı Adı" />
          <input type="password" placeholder="Şifre" />
          <button type="submit">Giriş Yap</button>
        </form>
      </div>
    </div>
  )
}

export default Login
