import { createContext } from "react";
import { useState, useEffect } from "react";

export const ThemeContext=createContext();

function ThemeProvider({children}){

    // Initialize dark mode from localStorage or default to false
    const[dark,setDark]=useState(() => {
        const savedTheme = localStorage.getItem('shopkart-theme');
        return savedTheme ? JSON.parse(savedTheme) : false;
    });

    // Save theme preference to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('shopkart-theme', JSON.stringify(dark));
    }, [dark]);

return(
    
        <ThemeContext.Provider value={{dark,setDark}} >
            {children}
        </ThemeContext.Provider>

        
    
);
}

export default ThemeProvider;
