"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ArrowRight, X, HeartPulse } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function FloatingCareDock() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 440) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-40 pointer-events-auto"
        >
          <div className="flex items-center justify-between sm:justify-start gap-2 rounded-full bg-card/95 dark:bg-slate-900/95 backdrop-blur-xl border border-border shadow-2xl shadow-blue-950/20 p-1.5 pl-3 sm:pl-3.5 ring-1 ring-primary/15">
            <div className="hidden md:flex items-center gap-2 pr-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-bold text-foreground whitespace-nowrap">
                {t({
                  en: "Need Home Care?",
                  es: "¿Necesita Cuidado?",
                  fr: "Besoin de Soins ?",
                  de: "Pflege benötigt?",
                })}
              </span>
            </div>

            <a
              href="tel:6105341414"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>610-534-1414</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] hover:from-[#9d101c] hover:to-[#c21825] text-white font-bold text-xs sm:text-sm shadow-md shadow-red-900/20 transition-all whitespace-nowrap"
            >
              <HeartPulse className="w-3.5 h-3.5 hidden sm:inline" />
              <span>
                {t({
                  en: "Request Care",
                  es: "Solicitar Cuidado",
                  fr: "Demander des Soins",
                  de: "Pflege Anfragen",
                })}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Hide quick care bar"
              title="Hide"
              className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

