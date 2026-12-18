"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, X, ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { cmsApi } from "@/lib/api";
import { useI18n, localizeServiceName } from "@/lib/i18n";

export default function TopBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const { lang, t } = useI18n();

  const { data: bannerData } = useQuery({
    queryKey: ["cms", "global", "banner"],
    queryFn: () => cmsApi.getSection("global", "banner"),
  });

  useEffect(() => {
    const dismissed = sessionStorage.getItem("dismissed-notice-banner");
    const cmsIsActive = bannerData?.content?.isActive ?? true;

    if (!dismissed && cmsIsActive) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [bannerData]);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("dismissed-notice-banner", "true");
  };

  const defaultBannerText = t({
    en: "Reliant Home Health Agency Inc. is a fully accredited nursing agency. We are NOT affiliated with 'Reliant at Home Care' which recently closed operations.",
    es: "Reliant Home Health Agency Inc. es una agencia de enfermería totalmente acreditada. NO estamos afiliados con 'Reliant at Home Care' que cerró recientemente.",
    fr: "Reliant Home Health Agency Inc. est une agence de soins infirmiers accréditée. Nous ne sommes PAS affiliés à 'Reliant at Home Care' qui a fermé ses portes.",
    de: "Reliant Home Health Agency Inc. ist ein vollständig akkreditierter Pflegedienst. Wir stehen in KEINER Verbindung zu 'Reliant at Home Care', das kürzlich geschlossen wurde.",
  });
  const text = (lang === "en" && bannerData?.content?.text) || defaultBannerText;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-gradient-to-r from-[#7a0914] via-[#b81422] to-[#8a0d19] text-white overflow-hidden shadow-md relative z-[100] border-b border-white/15"
        >
          <div className="container mx-auto px-4 py-2.5 flex items-start sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
              <div className="bg-amber-400/20 border border-amber-300/40 p-1.5 rounded-lg shrink-0 mt-0.5 sm:mt-0">
                <AlertTriangle className="w-4 h-4 text-amber-200" />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 flex-wrap">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-white/15 text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase w-fit">
                  {t({ en: "Important Notice", es: "Aviso Importante", fr: "Avis Important", de: "Wichtiger Hinweis" })}
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/95 leading-snug">
                  {text}
                </span>
                <Link
                  href="/notice"
                  className="inline-flex items-center gap-0.5 text-xs sm:text-sm font-bold text-amber-200 hover:text-white underline decoration-amber-200/50 underline-offset-4 hover:decoration-white transition-all group mt-0.5 sm:mt-0 shrink-0"
                >
                  {t({
                    en: "Read Official Statement",
                    es: "Leer Declaración Oficial",
                    fr: "Lire la Déclaration Officielle",
                    de: "Offizielle Erklärung Lesen",
                  })}
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              className="p-1.5 hover:bg-white/15 rounded-lg transition-colors shrink-0 -mr-1 cursor-pointer"
              title="Dismiss notice"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4 text-white/85" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
