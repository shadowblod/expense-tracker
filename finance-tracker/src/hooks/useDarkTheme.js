import { useEffect, useState } from 'react';
import gsap from 'gsap';

export function useDarkTheme() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    document.body.classList.toggle('dark-theme', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => {
    const overlay = document.getElementById('flashOverlay');
    if (overlay) {
      gsap.fromTo(overlay, 
        { opacity: 0.8 }, 
        { opacity: 0, duration: 0.5, ease: 'power2.out' }
      );
    }

    setIsDark(prev => !prev);
  };

  return { isDark, toggleTheme };
}
