import { createContext } from "react";

export type Theme = "light" | "ocean" | "forest";

export type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
);
