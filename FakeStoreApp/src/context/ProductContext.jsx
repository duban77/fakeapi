import React, { createContext, useContext, useEffect, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [cachedProducts, setCachedProducts] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("fs_favs");
    if (raw) setFavorites(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem("fs_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (product) => {
    setFavorites(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  };

  return (
    <ProductContext.Provider value={{
      favorites,
      toggleFavorite,
      cachedProducts,
      setCachedProducts
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
