import React from "react";
import "./ProductCard.css";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category?: string;
}

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
  addToFavorites: (id: number) => void;
}

const CartIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const HeartIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  addToCart,
  addToFavorites,
}) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        {product.category && (
          <span className="product-category">{product.category}</span>
        )}
        <h3>{product.name}</h3>
        <p className="product-price">€{product.price}</p>

        <div className="product-buttons">
          <button className="cart-btn" onClick={() => addToCart(product)}>
            <CartIcon /> Añadir
          </button>
          <button
            className="fav-btn"
            onClick={() => addToFavorites(product.id)}
            aria-label="Añadir a favoritos"
          >
            <HeartIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
