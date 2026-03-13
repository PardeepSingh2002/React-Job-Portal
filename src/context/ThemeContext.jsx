// src/context/ThemeContext.jsx
import { createContext, useState } from "react";

// Named export of context
export const ThemeContext = createContext();

// Named export of provider
export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}