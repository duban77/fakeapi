import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Search from "./pages/Search";
import Original from "./pages/Original";
import Info from "./pages/Info";
import ProductDetail from "./components/ProductDetail";
import SplashScreen from "./components/SplashScreen";

import "./index.css";

function App(){
  const [loading, setLoading] = useState(true);
  if (loading) return <SplashScreen onFinish={() => setLoading(false)} />;

  return (
    <ProductProvider>
      <Router>
        <header>
          <nav className="navbar">
            <div className="nav-logo">🛍️ FakeStore</div>
            <ul className="nav-links">
              <li><NavLink to="/" end className={({isActive}) => isActive ? "active nav-link":"nav-link"}>Inicio</NavLink></li>
              <li><NavLink to="/favorites" className={({isActive}) => isActive ? "active nav-link":"nav-link"}>Favoritos</NavLink></li>
              <li><NavLink to="/search" className={({isActive}) => isActive ? "active nav-link":"nav-link"}>Buscar</NavLink></li>
              <li><NavLink to="/original" className={({isActive}) => isActive ? "active nav-link":"nav-link"}>Destacados</NavLink></li>
              <li><NavLink to="/info" className={({isActive}) => isActive ? "active nav-link":"nav-link"}>Info</NavLink></li>
            </ul>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/search" element={<Search />} />
            <Route path="/original" element={<Original />} />
            <Route path="/info" element={<Info />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </main>

        <footer>© {new Date().getFullYear()} FakeStoreApp — Data: fakeapi.net</footer>
      </Router>
    </ProductProvider>
  );
}

export default App;
