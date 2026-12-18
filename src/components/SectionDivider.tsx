interface SectionDividerProps {
  fillClass?: string;
  flip?: boolean;
  className?: string;
}

export default function SectionDivider({
  fillClass = "fill-background",
  flip = false,
  className = "",
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="relative block w-full h-8 sm:h-12 md:h-14"
      >
        <path
          d="M0,32 C240,68 480,68 720,38 C960,8 1200,8 1440,36 L1440,72 L0,72 Z"
          className={fillClass}
        />
      </svg>
    </div>
  );
}

