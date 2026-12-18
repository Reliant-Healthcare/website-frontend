"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme, type LanguageMode } from "./ThemeProvider";

const LANGUAGES: { code: LanguageMode; label: string; native: string; flag: string }[] = [
  { code: "en", label: "English", native: "English (Default)", flag: "🇺🇸" },
  { code: "es", label: "Spanish", native: "Español", flag: "🇪🇸" },
  { code: "fr", label: "French", native: "Français", flag: "🇫🇷" },
  { code: "de", label: "German", native: "Deutsch", flag: "🇩🇪" },
];

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, setLanguage, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeLang: LanguageMode = mounted ? language : "en";
  const current = LANGUAGES.find((l) => l.code === activeLang) || LANGUAGES[0];

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select website language"
        title="Select language"
        className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-full border px-2.5 text-xs font-extrabold tracking-tight whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          activeLang !== "en"
            ? "border-teal-600 bg-teal-600 text-white shadow-sm"
            : "border-border bg-secondary/70 hover:bg-secondary text-foreground"
        }`}
      >
        <Globe className="w-3.5 h-3.5 shrink-0" />
        <span>{current.code.toUpperCase()}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            role="listbox"
            aria-label="Language options"
            className="absolute right-0 mt-2 w-48 rounded-2xl border border-border bg-card/98 dark:bg-slate-900/98 backdrop-blur-xl shadow-2xl p-1.5 z-50"
          >
            {LANGUAGES.map((item) => {
              const selected = item.code === activeLang;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLanguage(item.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-foreground hover:bg-secondary/80"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm leading-none">{item.flag}</span>
                    <span>{item.native}</span>
                  </span>
                  {selected && <Check className="w-3.5 h-3.5 text-primary shrink-0" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
