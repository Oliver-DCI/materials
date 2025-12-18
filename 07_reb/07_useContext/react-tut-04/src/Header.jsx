import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const style = {
    padding: "12px 16px",
    background: theme === "light" ? "#f0f0f0" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  return (
    <header style={style}>
      <h1>Meine App</h1>
      <button onClick={toggleTheme}>
        {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </header>
  );
}