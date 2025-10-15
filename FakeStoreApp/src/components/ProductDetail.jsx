import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useProducts } from "../context/ProductContext";

const API = "https://fakeapi.net/products";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { toggleFavorite, favorites } = useProducts();

  useEffect(() => {
    axios.get(`${API}/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="loading">Cargando producto...</div>;

  const isFav = favorites.some(p => p.id === product.id);

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} />
      <h1>{product.title}</h1>
      <p className="price">${product.price}</p>
      <p>{product.description}</p>
      <p><strong>Categoría:</strong> {product.category}</p>
      <div className="detail-actions">
        <button className="favorite-btn" onClick={() => toggleFavorite(product)}>{isFav ? "Quitar favorito" : "Agregar a favoritos"}</button>
        <Link to="/" className="back-btn">⬅ Volver</Link>
      </div>
    </div>
  );
};

export default ProductDetail;
