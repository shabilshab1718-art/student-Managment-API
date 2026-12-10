
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext(null);

const defaultPreferences = {
  theme: "light",
  accentColor: "#110f13",
  name: "Admin",
};

const ACCENT_COLORS = [
  "#480bb1",
  "#2563eb",
  "#0891b2",
  "#059669",
  "#870f29",
  "#ea580c",
  "#9333ea",
  "#db2777",
];

export function ThemeProvider({ children }) {
  const [preferences, setPreferences] = useState(() => {
    try {
      const savedPreferences = localStorage.getItem("themePreferences");

      return savedPreferences
        ? {
            ...defaultPreferences,
            ...JSON.parse(savedPreferences),
          }
        : defaultPreferences;
    } catch {
      return defaultPreferences;
    }
  });

  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleSystemThemeChange = (event) => {
      setSystemDark(event.matches);
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange
      );
    };
  }, []);


  const isDark =
    preferences.theme === "dark" ||
    (preferences.theme === "system" && systemDark);

 
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    document.documentElement.style.setProperty(
      "--accent-color",
      preferences.accentColor
    );

    localStorage.setItem(
      "themePreferences",
      JSON.stringify(preferences)
    );
  }, [preferences, isDark]);

  // Change theme
  const changeTheme = (theme) => {
    if (!["light", "dark", "system"].includes(theme)) return;

    setPreferences((prev) => ({
      ...prev,
      theme,
    }));
  };

  // Change accent color
  const changeAccentColor = (color) => {
    if (!ACCENT_COLORS.includes(color)) return;

    setPreferences((prev) => ({
      ...prev,
      accentColor: color,
    }));
  };

  // Update user preferences
  const updatePreferences = (data) => {
    setPreferences((prev) => ({
      ...prev,
      ...data,
    }));
  };

  // Reset preferences
  const resetPreferences = () => {
    setPreferences(defaultPreferences);
  };

  const value = {
    preferences,
    isDark,
    systemDark,
    changeTheme,
    changeAccentColor,
    updatePreferences,
    resetPreferences,
    accentColors: ACCENT_COLORS,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside a ThemeProvider"
    );
  }

  return context;
}
