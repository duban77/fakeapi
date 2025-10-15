import React, { useEffect } from "react";
import "../styles/SplashScreen.css";

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const t = setTimeout(() => onFinish(), 2000);
    return () => clearTimeout(t);
  }, [onFinish]);

  return (
    <div className="splash-container">
      <img src="/icon.png" alt="App Icon" className="splash-icon" />
      <h1 className="splash-title">FakeStore</h1>
    </div>
  );
};

export default SplashScreen;
