import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductContext";

const API = "https://fakestoreapi.com/products"; // ✅ Usa la API real que devuelve un array

const Home = () => {
  const [products, setProducts] = useState([]);
  const { setCachedProducts } = useProducts();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(API);

        // ✅ Aseguramos que los datos sean un array antes de usarlos
        if (Array.isArray(res.data)) {
          setProducts(res.data);
          setCachedProducts(res.data);
        } else {
          console.error("Error: la API no devolvió un array", res.data);
          setProducts([]);
        }
      } catch (error) {
        console.error("Error al obtener productos:", error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [setCachedProducts]);

  return (
    <main>
      <h1 style={{ textAlign: "center", marginTop: "1rem" }}>Productos</h1>
      <div className="product-grid">
        {products.length > 0 ? (
          products.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <p style={{ textAlign: "center", marginTop: "2rem" }}>
            No hay productos disponibles.
          </p>
        )}
      </div>
    </main>
  );
};

export default Home;
