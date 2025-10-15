import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "https://fakestoreapi.com/products";

const Original = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(API)
      .then(res => {
        const data = res.data;
        const products = Array.isArray(data)
          ? data
          : Array.isArray(data.products)
          ? data.products
          : [];
        setProducts(products.slice(0, 12)); // muestra los 12 primeros
      })
      .catch(console.error);
  }, []);

  return (
    <main>
      <h1 style={{ textAlign: "center", marginTop: "1rem" }}>Selección Original</h1>
      <div style={{ maxWidth: 1000, margin: "1rem auto", padding: "0 1rem" }}>
        <p style={{ color: "var(--text-muted)" }}>Aquí mostramos una selección de 12 productos destacados:</p>
        <ul>
          {products.map(p => (
            <li key={p.id} style={{ padding: "6px 0" }}>
              <strong>{p.title}</strong> — ${p.price.toFixed(2)}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Original;
