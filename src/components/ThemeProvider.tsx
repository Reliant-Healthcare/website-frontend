"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

export type ThemeMode = "light" | "dark";
export type TextScaleMode = "normal" | "large" | "xlarge";
export type LanguageMode = "en" | "es" | "fr" | "de";

const SCALE_FONT_SIZES: Record<TextScaleMode, string> = {
  normal: "16px",
  large: "18.5px",
  xlarge: "20px",
};

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  textScale: TextScaleMode;
  setTextScale: (next: TextScaleMode) => void;
  toggleTextScale: () => void;
  language: LanguageMode;
  setLanguage: (next: LanguageMode) => void;
  toggleLanguage: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
  textScale: "normal",
  setTextScale: () => {},
  toggleTextScale: () => {},
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
  mounted: false,
});

function applyScaleToDom(mode: TextScaleMode) {
  const root = document.documentElement;
  root.classList.remove("text-scale-lg", "text-scale-xl");
  if (mode === "large") {
    root.classList.add("text-scale-lg");
  } else if (mode === "xlarge") {
    root.classList.add("text-scale-xl");
  }
  root.style.fontSize = SCALE_FONT_SIZES[mode];
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [textScale, setTextScaleState] = useState<TextScaleMode>("normal");
  const [language, setLanguageState] = useState<LanguageMode>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setThemeState(root.classList.contains("dark") ? "dark" : "light");

    let initialScale: TextScaleMode = "normal";
    try {
      const saved = localStorage.getItem("reliant-text-scale");
      if (saved === "large" || saved === "xlarge") {
        initialScale = saved;
      }
      const savedLang = localStorage.getItem("reliant-lang");
      if (savedLang === "en" || savedLang === "es" || savedLang === "fr" || savedLang === "de") {
        setLanguageState(savedLang);
        root.lang = savedLang;
      }
    } catch {
      // ignore storage errors
    }
    if (root.classList.contains("text-scale-xl")) initialScale = "xlarge";
    else if (root.classList.contains("text-scale-lg")) initialScale = "large";

    setTextScaleState(initialScale);
    applyScaleToDom(initialScale);
    setMounted(true);
  }, []);

  const applyTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    const root = document.documentElement;
    if (next === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("reliant-theme", next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark");
  }, [theme, applyTheme]);

  const applyTextScale = useCallback((next: TextScaleMode) => {
    setTextScaleState(next);
    applyScaleToDom(next);
    try {
      localStorage.setItem("reliant-text-scale", next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTextScale = useCallback(() => {
    const next: TextScaleMode =
      textScale === "normal" ? "large" : textScale === "large" ? "xlarge" : "normal";
    applyTextScale(next);
  }, [textScale, applyTextScale]);

  const applyLanguage = useCallback((next: LanguageMode) => {
    setLanguageState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("reliant-lang", next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    const order: LanguageMode[] = ["en", "es", "fr", "de"];
    const next = order[(order.indexOf(language) + 1) % order.length];
    applyLanguage(next);
  }, [language, applyLanguage]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: applyTheme,
        toggleTheme,
        textScale,
        setTextScale: applyTextScale,
        toggleTextScale,
        language,
        setLanguage: applyLanguage,
        toggleLanguage,
        mounted,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
