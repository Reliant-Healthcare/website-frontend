"use client";

import { useTheme } from "./ThemeProvider";

interface TextScaleToggleProps {
  className?: string;
}

export default function TextScaleToggle({ className = "" }: TextScaleToggleProps) {
  const { textScale, toggleTextScale, mounted } = useTheme();
  const activeScale = mounted ? textScale : "normal";

  const label =
    activeScale === "normal"
      ? "A+"
      : activeScale === "large"
        ? "A+ 115%"
        : "A++ 125%";

  const title =
    activeScale === "normal"
      ? "Switch to Large Text (115%)"
      : activeScale === "large"
        ? "Switch to Extra Large Text (125%)"
        : "Reset to Standard Text Size (100%)";

  const styleClasses =
    activeScale === "xlarge"
      ? "border-[#c21825] bg-[#c21825] text-white shadow-sm shadow-red-900/20"
      : activeScale === "large"
        ? "border-primary bg-primary text-primary-foreground shadow-sm"
        : "border-border bg-secondary/70 hover:bg-secondary text-foreground";

  return (
    <button
      type="button"
      onClick={toggleTextScale}
      aria-pressed={activeScale !== "normal"}
      aria-label={title}
      title={title}
      className={`inline-flex h-9 items-center justify-center rounded-full border px-3 text-xs font-extrabold tracking-tight whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${styleClasses} ${className}`}
    >
      <span className="leading-none">{label}</span>
    </button>
  );
}
