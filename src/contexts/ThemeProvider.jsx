import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("");

const savedTheme = sessionStorage?.theme;

const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(savedTheme && savedTheme != "undefined" && savedTheme != "null" ? savedTheme : "dark");
    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;

export const useTheme = () => useContext(ThemeContext);