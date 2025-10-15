import React from "react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

const Favorites = () => {
  const { favorites } = useProducts();

  return (
    <main>
      <h1 style={{ textAlign: "center", marginTop: "1rem" }}>❤️ Favoritos</h1>
      {favorites.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          No tienes productos favoritos todavía.
        </p>
      ) : (
        <div className="product-grid">
          {favorites.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Favorites;
