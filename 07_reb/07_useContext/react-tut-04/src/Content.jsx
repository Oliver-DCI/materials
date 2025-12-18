import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Content() {
  const { theme } = useContext(ThemeContext);

  const style = {
    padding: 20,
    background: theme === "light" ? "#fff" : "#222",
    color: theme === "light" ? "#111" : "#ddd",
    minHeight: "200px"
  };

  return (
    <main style={style}>
      <p>Der aktuelle Theme ist: <strong>{theme}</strong></p>
      <p>Hier steht Inhalt, der vom globalen Context profitiert.</p>
    </main>
  );
}