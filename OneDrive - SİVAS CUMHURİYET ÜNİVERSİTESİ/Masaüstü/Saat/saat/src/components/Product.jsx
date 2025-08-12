import React from 'react';
import '../css/productssss.css';  // Stil dosyan varsa
import { useNavigate } from 'react-router-dom';

function Product({ product }) {
  const { id, isim, aciklama, url, fiyat } = product;  // fiyat ekledim
  const navigate = useNavigate();

  const cardStyle = {
    backgroundColor: '#1e1e1e',
    borderRadius: '10px',
    padding: '15px',
    width: '250px',
    boxShadow: '0 0 10px rgba(255, 255, 255, 0.1)',
    color: 'white',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  };

  const imgStyle = {
    borderRadius: '8px',
    objectFit: 'cover',
    width: '100%',
    height: '180px',
    marginBottom: '10px',
  };

  const buttonStyle = {
    fontSize: '0.9rem',
    borderRadius: '5px',
    backgroundColor: 'black',
    color: 'white',
    marginTop: '10px',
    padding: '8px 12px',
    cursor: 'pointer',
  };

  return (
    <div style={cardStyle}>
      <img src={url} alt={isim} style={imgStyle} />
      <h3>{isim}</h3>
      <p style={{ fontSize: '0.9rem', color: 'wheat' }}>{aciklama}</p>
      <p style={{ fontWeight: 'bold', fontSize: '1.1rem', marginTop: '5px' }}>
        Fiyat: {fiyat} ₺
      </p>
      <button onClick={() => navigate('/product-details/' + id)} style={buttonStyle}>
        Detaylar
      </button>
    </div>
  );
}

export default Product;
