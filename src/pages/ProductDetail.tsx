import React from "react";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <div className="product-detail">
      <div className="product-image">
        <img src="/images/product.jpg" />
      </div>

      <div className="product-info">
        <h1>Nombre del producto</h1>

        <p className="price">$59.99</p>

        <p>Producto premium con envío internacional y garantía.</p>

        <button className="buy">Comprar ahora</button>

        <button className="cart">Añadir al carrito</button>
      </div>
    </div>
  );
};

export default ProductDetail;
