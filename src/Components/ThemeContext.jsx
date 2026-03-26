import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const themes = {
  
  sunset:  { primary: '#ff5400', bg: '#1a0f0f' },
  ocean:   { primary: '#00f5d4', bg: '#05161a' },
  forest:   { primary: '#3b82f6', bg: '#09090b' },
  midnightBlue: { primary: '#10b981', bg: '#061a14' },
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'ocean';
  });

  const toggleTheme = () => {
    const keys = Object.keys(themes);
    const currentIndex = keys.indexOf(theme);
    const nextIndex = (currentIndex + 1) % keys.length;
    setTheme(keys[nextIndex]);
  };

  useEffect(() => {
    const current = themes[theme];

    if (current) {
      document.documentElement.style.setProperty('--primary-accent', current.primary);
      document.documentElement.style.setProperty('--site-bg', current.bg);
      document.body.style.backgroundColor = current.bg;
    }

    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);