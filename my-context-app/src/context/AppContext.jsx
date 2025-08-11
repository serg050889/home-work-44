import React, { createContext, useState } from "react";

export const AppContext = createContext({
    users: [],
    theme: "light",
    toggleTheme: () => {}
});

export const AppProvider = ({ children }) => {
    const [users] = useState([
        { id: 1, name: "Данило", age: 10 },
        { id: 2, name: "Валентина", age: 36 }
    ]);

    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme(prev => (prev === "light" ? "dark" : "light"));
    };

    return (
        <AppContext.Provider value={{ users, theme, toggleTheme }}>
            {children}
        </AppContext.Provider>
    );
};