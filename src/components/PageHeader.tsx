"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export type PageHeaderAccent = "brand" | "crimson" | "blue" | "teal" | "violet" | "amber" | "emerald";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description: string;
  badge?: string;
  breadcrumbs?: BreadcrumbItem[];
  accent?: PageHeaderAccent;
}

const ACCENT_GRADIENTS: Record<PageHeaderAccent, string> = {
  brand: "from-[#0d2247] via-[#19448d] to-[#8a1222]",
  crimson: "from-[#4a0812] via-[#9e1422] to-[#1a3e82]",
  blue: "from-[#0a1d42] via-[#184a99] to-[#0e6f8c]",
  teal: "from-[#0a2540] via-[#0e5e7a] to-[#0d8b7d]",
  violet: "from-[#17194b] via-[#3730a3] to-[#861942]",
  amber: "from-[#14254c] via-[#1e468a] to-[#9a4a12]",
  emerald: "from-[#0c2642] via-[#0e6b5e] to-[#1a4b8c]",
};

export default function PageHeader({
  title,
  description,
  badge,
  breadcrumbs,
  accent = "brand",
}: PageHeaderProps) {
  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br ${ACCENT_GRADIENTS[accent]} text-white py-20 lg:py-24 border-b border-white/10`}
    >
      {/* Decorative dot grid & ambient glows */}
      <div className="absolute inset-0 bg-dot-pattern opacity-45 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rose-500/20 blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-blue-100/80">
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors font-medium">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-semibold">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {badge && (
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white mb-5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              {badge}
            </div>
          )}

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
            {title}
          </h1>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-blue-50/90 max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>

      {/* Bottom smooth accent hairline */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-rose-500/80 via-sky-400/80 to-teal-400/80" />
    </section>
  );
}
