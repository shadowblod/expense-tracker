import React from 'react';
import { useDarkTheme } from '../hooks/useDarkTheme';

const ThemeToggleButton = () => {
  const { isDark, toggleTheme } = useDarkTheme();

  return (
    <button onClick={toggleTheme}>
      {isDark ? '🌞 ' : '🌚'}
    </button>
  );
};

export default ThemeToggleButton;
