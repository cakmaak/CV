import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
import {setselectedproduct} from '../Slices/ProductSlice'
import { CiCircleMinus, CiCirclePlus } from 'react-icons/ci'
import { addToBasket } from '../Slices/BasketSlice'


function ProductDetails() {
  const { id } = useParams()
  const { products, selectedProduct } = useSelector((store) => store.product)
  const dispatch = useDispatch()
  const [count, setCount] = useState(0)
  const [successMessage, setSuccessMessage] = useState('')


  const getProductByid = () => {
    products && products.forEach((product) => {
      if (product.id == id) {
        dispatch(setselectedproduct(product))
      } else {
        console.log("payload bos");
      }
    })
  }

  useEffect(() => {
    getProductByid()
  }, [id, products, dispatch])

  if (!selectedProduct || Object.keys(selectedProduct).length === 0) {
    return <div style={{ color: "white" }}>Ürün yükleniyor...</div>;
  }

  const { fiyat, url, isim, aciklama } = selectedProduct

  const increament = () => {
    if (count >= 0) {
      setCount(count + 1)
    }
  }

  const decreament = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  const handleaddtobasket=()=>{

    if (count<=0) {
      alert("Lütfen geçerli ürün miktarı giriniz")
      return;
    }
    setSuccessMessage("Ürün başarıyla eklendi..")
    dispatch(addToBasket({productid:id,quantity:count}))
  }

  

  return (
    <div style={{ marginLeft: "200px" }}>
      <div style={{ marginTop: '30px', display: "flex", flexDirection: "row", justifyContent: "center" }}>
        <img src={url} height={500} width={550} alt="" style={{ borderRadius: "10px", marginLeft: "40px", marginTop: "100px" }} />
        <div>
          <h1 style={{ fontFamily: 'arial', color: "white", marginLeft: "200px", marginTop: "100px" }}>{isim}</h1>
          <p style={{ fontFamily: 'arial', fontSize: '20px', color: "white", marginLeft: "200px" }}>{aciklama}</p>
          <h1 style={{ marginLeft: "20px", color: "white" }}> Fiyat {fiyat} ₺</h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginTop: "450px", marginRight: "550px", color: "white" }}>
          <CiCirclePlus onClick={increament} style={{ fontSize: '40px' }} />
          <span style={{ fontSize: '35px', marginRight: '5px' }}>{count}</span>
          <CiCircleMinus onClick={decreament} style={{ fontSize: '40px', marginLeft: '5px' }} />
          <div>
            <button style={{ color: "red", fontPalette: "dark" }}  onClick={handleaddtobasket}>Sepete Ekle</button>
          </div>
        </div>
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

export default ProductDetails
