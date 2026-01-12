// ### 1. Typsierung √
// ### 2. Context erstellen √
// ### 3. Provider implementieren √
// ### 4. Custom Hook erstellen
// ###  5. Konsumieren

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// ### 1. Type-Definition
type ThemeContextType = {
  theme: string;
  toggleTheme?: () => void;
};
type Theme = "light" | "dark";
//type Language = "german" | "spanish";

// ### 2.
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
//const LoginContext = createContext<LoginContextType | undefined>(undefined);
//const UserContext = createContext<UserContextType | undefined>(undefined);

// ### 3. Provider erstellen
// logik

// #### HilfsVariable für LocalStorage
const localThemeKey = "app_theme";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // ## Lazzy initialiasierung
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem(localThemeKey);

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return "light";
  });

  //## Setz Eienstellung für den ThemeModus
  useEffect(() => {
    localStorage.setItem(localThemeKey, theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// ### 4. custom hook
// 1. useContext ansprechen und als Argument ThemeContext überreichen
// 2. Prüfen, nach der Variable context, ob es gibt.

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw Error("useTheme liegt nicht vor");
  return context;
};
