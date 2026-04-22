import { useTheme } from "../context/useTheme";

const themes = [
  { value: "light", label: "Light" },
  { value: "ocean", label: "Ocean" },
  { value: "forest", label: "Forest" },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-switcher" aria-label="Theme switcher">
      {themes.map((themeOption) => (
        <button
          key={themeOption.value}
          type="button"
          className={theme === themeOption.value ? "active" : ""}
          onClick={() => setTheme(themeOption.value)}
        >
          {themeOption.label}
        </button>
      ))}
    </div>
  );
}
