export type ServiceThemeKey =
  | "crimson"
  | "blue"
  | "violet"
  | "teal"
  | "sky"
  | "rose"
  | "amber"
  | "emerald"
  | "indigo"
  | "orange"
  | "green";

export interface ServiceThemeStyle {
  iconBg: string;
  iconText: string;
  iconHover: string;
  cardHoverBorder: string;
  topBar: string;
  pillBg: string;
  pillText: string;
  pillBorder: string;
  checkColor: string;
  headerAccent: "brand" | "crimson" | "blue" | "teal" | "violet" | "amber" | "emerald";
}

export const SERVICE_THEMES: Record<ServiceThemeKey, ServiceThemeStyle> = {
  crimson: {
    iconBg: "bg-red-50 dark:bg-red-950/50",
    iconText: "text-[#c21825] dark:text-rose-400",
    iconHover: "group-hover:bg-[#c21825] group-hover:text-white",
    cardHoverBorder: "hover:border-red-400/60 dark:hover:border-rose-500/50",
    topBar: "from-[#b81422] to-rose-500",
    pillBg: "bg-red-50 dark:bg-red-950/40",
    pillText: "text-[#b81422] dark:text-rose-300",
    pillBorder: "border-red-200 dark:border-red-800/60",
    checkColor: "text-[#c21825] dark:text-rose-400",
    headerAccent: "crimson",
  },
  blue: {
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
    iconText: "text-[#184a99] dark:text-sky-400",
    iconHover: "group-hover:bg-[#184a99] group-hover:text-white",
    cardHoverBorder: "hover:border-blue-400/60 dark:hover:border-sky-500/50",
    topBar: "from-[#184a99] to-blue-500",
    pillBg: "bg-blue-50 dark:bg-blue-950/40",
    pillText: "text-[#184a99] dark:text-sky-300",
    pillBorder: "border-blue-200 dark:border-blue-800/60",
    checkColor: "text-[#184a99] dark:text-sky-400",
    headerAccent: "blue",
  },
  violet: {
    iconBg: "bg-violet-50 dark:bg-violet-950/50",
    iconText: "text-violet-700 dark:text-violet-400",
    iconHover: "group-hover:bg-violet-600 group-hover:text-white",
    cardHoverBorder: "hover:border-violet-400/60 dark:hover:border-violet-500/50",
    topBar: "from-violet-600 to-purple-500",
    pillBg: "bg-violet-50 dark:bg-violet-950/40",
    pillText: "text-violet-700 dark:text-violet-300",
    pillBorder: "border-violet-200 dark:border-violet-800/60",
    checkColor: "text-violet-600 dark:text-violet-400",
    headerAccent: "violet",
  },
  teal: {
    iconBg: "bg-teal-50 dark:bg-teal-950/50",
    iconText: "text-teal-700 dark:text-teal-400",
    iconHover: "group-hover:bg-teal-600 group-hover:text-white",
    cardHoverBorder: "hover:border-teal-400/60 dark:hover:border-teal-500/50",
    topBar: "from-teal-600 to-cyan-500",
    pillBg: "bg-teal-50 dark:bg-teal-950/40",
    pillText: "text-teal-700 dark:text-teal-300",
    pillBorder: "border-teal-200 dark:border-teal-800/60",
    checkColor: "text-teal-600 dark:text-teal-400",
    headerAccent: "teal",
  },
  sky: {
    iconBg: "bg-sky-50 dark:bg-sky-950/50",
    iconText: "text-sky-700 dark:text-sky-400",
    iconHover: "group-hover:bg-sky-600 group-hover:text-white",
    cardHoverBorder: "hover:border-sky-400/60 dark:hover:border-sky-500/50",
    topBar: "from-sky-600 to-blue-500",
    pillBg: "bg-sky-50 dark:bg-sky-950/40",
    pillText: "text-sky-700 dark:text-sky-300",
    pillBorder: "border-sky-200 dark:border-sky-800/60",
    checkColor: "text-sky-600 dark:text-sky-400",
    headerAccent: "blue",
  },
  rose: {
    iconBg: "bg-rose-50 dark:bg-rose-950/50",
    iconText: "text-rose-700 dark:text-rose-400",
    iconHover: "group-hover:bg-rose-600 group-hover:text-white",
    cardHoverBorder: "hover:border-rose-400/60 dark:hover:border-rose-500/50",
    topBar: "from-rose-600 to-pink-500",
    pillBg: "bg-rose-50 dark:bg-rose-950/40",
    pillText: "text-rose-700 dark:text-rose-300",
    pillBorder: "border-rose-200 dark:border-rose-800/60",
    checkColor: "text-rose-600 dark:text-rose-400",
    headerAccent: "crimson",
  },
  amber: {
    iconBg: "bg-amber-50 dark:bg-amber-950/50",
    iconText: "text-amber-700 dark:text-amber-400",
    iconHover: "group-hover:bg-amber-600 group-hover:text-white",
    cardHoverBorder: "hover:border-amber-400/60 dark:hover:border-amber-500/50",
    topBar: "from-amber-500 to-orange-500",
    pillBg: "bg-amber-50 dark:bg-amber-950/40",
    pillText: "text-amber-800 dark:text-amber-300",
    pillBorder: "border-amber-200 dark:border-amber-800/60",
    checkColor: "text-amber-600 dark:text-amber-400",
    headerAccent: "amber",
  },
  emerald: {
    iconBg: "bg-emerald-50 dark:bg-emerald-950/50",
    iconText: "text-emerald-700 dark:text-emerald-400",
    iconHover: "group-hover:bg-emerald-600 group-hover:text-white",
    cardHoverBorder: "hover:border-emerald-400/60 dark:hover:border-emerald-500/50",
    topBar: "from-emerald-600 to-teal-500",
    pillBg: "bg-emerald-50 dark:bg-emerald-950/40",
    pillText: "text-emerald-700 dark:text-emerald-300",
    pillBorder: "border-emerald-200 dark:border-emerald-800/60",
    checkColor: "text-emerald-600 dark:text-emerald-400",
    headerAccent: "emerald",
  },
  indigo: {
    iconBg: "bg-indigo-50 dark:bg-indigo-950/50",
    iconText: "text-indigo-700 dark:text-indigo-400",
    iconHover: "group-hover:bg-indigo-600 group-hover:text-white",
    cardHoverBorder: "hover:border-indigo-400/60 dark:hover:border-indigo-500/50",
    topBar: "from-indigo-600 to-blue-600",
    pillBg: "bg-indigo-50 dark:bg-indigo-950/40",
    pillText: "text-indigo-700 dark:text-indigo-300",
    pillBorder: "border-indigo-200 dark:border-indigo-800/60",
    checkColor: "text-indigo-600 dark:text-indigo-400",
    headerAccent: "violet",
  },
  orange: {
    iconBg: "bg-orange-50 dark:bg-orange-950/50",
    iconText: "text-orange-700 dark:text-orange-400",
    iconHover: "group-hover:bg-orange-600 group-hover:text-white",
    cardHoverBorder: "hover:border-orange-400/60 dark:hover:border-orange-500/50",
    topBar: "from-orange-500 to-rose-500",
    pillBg: "bg-orange-50 dark:bg-orange-950/40",
    pillText: "text-orange-700 dark:text-orange-300",
    pillBorder: "border-orange-200 dark:border-orange-800/60",
    checkColor: "text-orange-600 dark:text-orange-400",
    headerAccent: "amber",
  },
  green: {
    iconBg: "bg-green-50 dark:bg-green-950/50",
    iconText: "text-green-700 dark:text-green-400",
    iconHover: "group-hover:bg-green-600 group-hover:text-white",
    cardHoverBorder: "hover:border-green-400/60 dark:hover:border-green-500/50",
    topBar: "from-green-600 to-emerald-500",
    pillBg: "bg-green-50 dark:bg-green-950/40",
    pillText: "text-green-700 dark:text-green-300",
    pillBorder: "border-green-200 dark:border-green-800/60",
    checkColor: "text-green-600 dark:text-green-400",
    headerAccent: "emerald",
  },
};

