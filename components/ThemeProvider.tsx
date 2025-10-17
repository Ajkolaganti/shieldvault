
import * as React from 'react';

type Theme = 'dark' | 'high-contrast';

interface ThemeProviderState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeProviderContext = React.createContext<ThemeProviderState | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = React.useState<Theme>(() => {
    try {
      const storedTheme = window.localStorage.getItem('shieldvault-theme') as Theme | null;
      return storedTheme || 'dark';
    } catch (e) {
      console.warn('Could not read theme from localStorage', e);
      return 'dark';
    }
  });

  React.useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark', 'high-contrast');
    root.classList.add(theme);
    try {
      window.localStorage.setItem('shieldvault-theme', theme);
    } catch (e) {
      console.error('Failed to save theme to localStorage', e);
    }
  }, [theme]);

  const value = { theme, setTheme };

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
};

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
