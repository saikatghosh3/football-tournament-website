'use client';

import { useState, useCallback } from 'react';
import { useTheme } from '@/components/theme-provider';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [flipping, setFlipping] = useState(false);

  const handleToggle = useCallback(() => {
    setFlipping(true);
    toggleTheme();
    setTimeout(() => setFlipping(false), 600);
  }, [toggleTheme]);

  if (!mounted) {
    return (
      <div className={`w-10 h-10 rounded-lg bg-secondary/50 ${className}`} />
    );
  }

  return (
    <button
      onClick={handleToggle}
      className={`relative w-10 h-10 rounded-lg border border-border bg-secondary/50 hover:bg-secondary hover:border-accent/50 flex items-center justify-center transition-all duration-200 ${className}`}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      style={{ perspective: '800px' }}
    >
      <div
        className={`w-full h-full flex items-center justify-center transition-transform duration-500 ${flipping ? 'animate-[theme-flip_0.6s_cubic-bezier(0.4,0,0.2,1)]' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Sun
          className={`w-5 h-5 text-amber-500 absolute transition-all duration-300 ${
            theme === 'dark'
              ? 'opacity-100 rotate-0 scale-100'
              : 'opacity-0 rotate-90 scale-0'
          }`}
        />
        <Moon
          className={`w-5 h-5 text-blue-400 absolute transition-all duration-300 ${
            theme === 'light'
              ? 'opacity-100 rotate-0 scale-100'
              : 'opacity-0 -rotate-90 scale-0'
          }`}
        />
      </div>
    </button>
  );
}
