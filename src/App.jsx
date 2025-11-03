import React, { useState, useMemo } from "react";
import './App.css';
import './styles/themes.css'; 
import './styles/theme-overrides.css'; 
import Menu from './components/Menu';
import About from './pages/About';
import Proyectos from './pages/Proyectos';
import Home from './pages/Home';
import Skills from './pages/Skills';
import Crudproyectos from "./pages/Crudproyectos";
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import Login from './components/Loguin';

import "./App.css";
import Contacto from "./components/Contacto";

export default function App() {
  const [_, setClickSequence] = useState([]);
  const [showSecretSection, setShowSecretSection] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState("light");

  const handleSecretClick = (type) => {
    setClickSequence((prev) => {
      const newSeq = [...prev, type];
      const trimmed = newSeq.slice(-3);

      if (
        trimmed[0] === "flutter" &&
        trimmed[1] === "cat" &&
        trimmed[2] === "flutter"
      ) {
        setShowSecretSection(true);
      }

      return trimmed;
    });
  };

  const connectionLines = useMemo(() => {
    const lineClasses = [
      "vertical-left",
      "vertical-right",
      "horizontal",
      "vertical-center",
      "light-left",
      "light-right",
      "light-center",
    ];

    return Array.from({ length: 3 }).map((_, i) => (
      <div className="connection-line" key={i}>
        {lineClasses.map((cls) => (
          <div className={cls} key={cls} />
        ))}
      </div>
    ));
  }, []);

  return (
    <div className={`App ${theme}`}>
      <div className="grid" />
      <div className="lines" id="lines">
        {connectionLines}
      </div>

      <header className="app-header">
        <Menu showMenu={true} />
        <ThemeToggle onToggle={setTheme} currentTheme={theme} />
      </header>

      <section id="home">
        <Home onSecretClick={handleSecretClick} />
      </section>
      <section id="skills">
        <Skills onSecretClick={handleSecretClick} />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="proyectos">
        <Proyectos />
      </section>

      {showSecretSection && (
        <section id="secret" className="secret-section">
          {!isLoggedIn ? (
            <Login onLoginSuccess={setIsLoggedIn} />
          ) : (
            <Crudproyectos />
          )}
        </section>
      )}

      <Contacto />
    </div>
  );
}


