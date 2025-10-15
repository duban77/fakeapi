import React from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const ProductCard = ({ product }) => {
  const { favorites, toggleFavorite } = useProducts();
  const isFav = favorites.some(p => p.id === product.id);

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="price">${product.price}</p>
        <div className="actions">
          <button className="favorite-btn" onClick={() => toggleFavorite(product)}>
            {isFav ? "❤️" : "🤍"}
          </button>
          <Link to={`/product/${product.id}`} className="detail-btn">Ver</Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
