import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getbasketitem, setQuantity } from "../Slices/BasketSlice";
import { CiCircleMinus, CiCirclePlus } from 'react-icons/ci';
import { takeorder } from '../Slices/BasketSlice';

function Basket() {
  const dispatch = useDispatch();
  const { basketitem } = useSelector((store) => store.basket);
  const [successMessage, setSuccessMessage] = useState('')

  function takesorders() {

    setSuccessMessage("Siparişiniz verildi siparişlerim sayfasından kontrol edebilirsiniz")
    dispatch(takeorder())

    
  }

  
  const [counts, setCounts] = useState({});

  useEffect(() => {
    dispatch(getbasketitem());
  }, [dispatch]);


  useEffect(() => {
    if (basketitem) {
      const initialCounts = {};
      basketitem.forEach(item => {
        initialCounts[item.id] = item.adet;
      });
      setCounts(initialCounts);
    }
  }, [basketitem]);

  const increment = (id) => {
    setCounts(prev => {
      const newCount = (prev[id] || 0) + 1;
      return { ...prev, [id]: newCount };
    });
  };

  const decrement = (id) => {
    setCounts(prev => {
      const newCount = (prev[id] > 0 ? prev[id] - 1 : 0);
      return { ...prev, [id]: newCount };
    });
  };

  const changeQuantity = (id) => {
    const newQuantity = counts[id];
    dispatch(setQuantity({ basketItemId: id, newQuantity }));
  };

  const total = basketitem
    ? basketitem.reduce((acc, item) => acc + item.product.fiyat * item.adet, 0)
    : 0;

  return (
    <div style={{
      marginTop: "150px",
      display: 'flex',
      flexWrap: 'wrap',
      gap: '20px',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {basketitem && basketitem.map((item) => (
        <div
          key={item.id}
          style={{
            backgroundColor: '#1e1e1e',
            borderRadius: '10px',
            padding: '15px',
            width: '250px',
            boxShadow: '0 0 10px rgba(255, 255, 255, 0.1)',
            textAlign: 'center'
          }}
        >
          <img
            src={item.product.url}
            width="200"
            height="180"
            alt={item.product.isim}
            style={{ borderRadius: '8px', objectFit: 'cover' }}
          />
          <h3 style={{ color: 'white', margin: '10px 0' }}>{item.product.isim}</h3>
          <p style={{ color: 'wheat' }}>Fiyat: {item.product.fiyat} ₺</p>
          <p style={{ color: 'wheat' }}>Adet : {counts[item.id] || 0}</p>

          <CiCirclePlus
            style={{ color: 'white', cursor: 'pointer', fontSize: '24px', marginRight: '10px' }}
            onClick={() => increment(item.id)}
          />
          <CiCircleMinus
            style={{ color: 'white', cursor: 'pointer', fontSize: '24px' }}
            onClick={() => decrement(item.id)}
          />
          <br />
          <button
            onClick={() => changeQuantity(item.id)}
            style={{ marginTop: '10px', cursor: 'pointer' }}
          >
            Adeti Değiştir
          </button>
        </div>
      ))}

      <div style={{
        width: '100%',
        marginTop: '40px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: 'white' }}>
          Toplam Sepet Tutarı: {total} ₺
        </h2>
        <button style={{ color: "red", fontPalette: "dark" } } onClick={takesorders}>Sipariş ver</button>
      </div>
      
       <div style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: 'green',
          color: 'white',
          padding: '15px 25px',
          borderRadius: '8px',
          fontWeight: 'bold',
          boxShadow: '0 0 10px rgba(0,0,0,0.3)'
        }}>
          {successMessage}
        </div>


    </div>
  )
}

export default Basket
