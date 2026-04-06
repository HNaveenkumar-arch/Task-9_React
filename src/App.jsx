import React, { useState, createContext } from "react";
import Profileimg from './Components/Profileimg';
import "./App.css";

// create context
export const ThemeContext = createContext();

export default function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`app ${theme}`}>
        <h2>Theme using useContext</h2>

        <button onClick={toggleTheme}>
          Change Theme
        </button>

        <Profileimg/>
      </div>
    </ThemeContext.Provider>
  );
}







