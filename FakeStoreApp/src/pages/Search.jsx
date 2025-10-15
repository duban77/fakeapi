import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const API = "https://fakestoreapi.com/products";

const Search = () => {
  const [query, setQuery] = useState("");
  const [all, setAll] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    axios.get(API)
      .then(res => {
        const data = res.data;
        const products = Array.isArray(data)
          ? data
          : Array.isArray(data.products)
          ? data.products
          : [];
        setAll(products);
        setResults(products);
      })
      .catch(console.error);
  }, []);

  const handleSearch = (e) => {
    const text = e.target.value.toLowerCase();
    setQuery(text);

    const filtered = Array.isArray(all)
      ? all.filter(p => p.title.toLowerCase().includes(text))
      : [];

    setResults(filtered);
  };

  return (
    <div className="search-page">
      <h1>🔍 Buscar Productos</h1>
      <input
        type="text"
        placeholder="Escribe para buscar..."
        value={query}
        onChange={handleSearch}
        className="search-input"
      />
      <div className="product-grid">
        {results.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default Search;
