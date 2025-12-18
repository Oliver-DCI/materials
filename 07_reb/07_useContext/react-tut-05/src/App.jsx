import { useState, useContext } from "react";
import { ThemeContext, ThemeUpContext } from "./ThemeContext";

// const ThemeContext = createContext("light");
// const ThemeUpContext = createContext(() => {});

function ThemedButton() {
  const theme = useContext(ThemeContext);
  const setTheme = useContext(ThemeUpContext);

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className={theme}
    >
      Ich bin ein {theme} Button{" "}
    </button>
  );
}

function App() {
  const [theme, setTheme] = useState("light");

  return (
    // Setze theme als Datensatz zum globalen Context
    // Setze die Funktion setTheme als Funktion zum globalen Context
    <ThemeContext.Provider value={theme}> 
      <ThemeUpContext.Provider value={setTheme}> 
        <ThemedButton />
      </ThemeUpContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;
