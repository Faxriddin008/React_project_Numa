// src/components/ToggleTheme.jsx
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ToggleTheme = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="toggle-theme">
      {theme === "light" ? "🌙 Tun" : "☀️ Kun"}
    </button>
  );
};

export default ToggleTheme;
