import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const lightTheme = {
  dark: false,
  background: '#F0F4F8',
  surface: '#FFFFFF',
  primary: '#4A90E2',
  primaryLight: '#EEF4FF',
  text: '#1A1A2E',
  textSecondary: '#888',
  border: '#E8E8E8',
  success: '#34C759',
  tabBar: '#FFFFFF',
  card: '#FFFFFF',
};

export const darkTheme = {
  dark: true,
  background: '#0F0F1A',
  surface: '#1E1E2E',
  primary: '#6BB5FF',
  primaryLight: '#1A2A3E',
  text: '#FFFFFF',
  textSecondary: '#888',
  border: '#2A2A3A',
  success: '#30D158',
  tabBar: '#1E1E2E',
  card: '#1E1E2E',
};

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;
  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
