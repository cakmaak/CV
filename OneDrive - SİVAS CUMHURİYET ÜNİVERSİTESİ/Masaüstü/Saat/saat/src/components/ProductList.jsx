import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllProducts } from '../Slices/ProductSlice';
import '../css/Product.css';
import Product from './Product';
import saatImage from '../images/saat.jpg'; 

function ProductList() {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getAllProducts());
  }, []);

  return (
    <div>
      {/* Sabit Header */}
      <div className="fixed-header">
        <p className="h1">Watalme<br />place</p>
        <h2 className="h2">
          zerafeti ve şıklığıyla casio scotch whiskey <br />
          muhteşemliğin ve asaletin konumu
        </h2>

        <div className="custom-card card text-white bg-dark shadow">
          <img src={saatImage} className="card-img-top" alt="Ürün görseli" />
          <div className="card-body">
            <h5 className="card-title">Casio Scotch Whiskey</h5>
          </div>
        </div>
      </div>

      <div className="product-list">
  {products.map(product => (
    <Product key={product.id} product={product} />
  ))}
</div>
    </div>
  );
}

export default ProductList;
