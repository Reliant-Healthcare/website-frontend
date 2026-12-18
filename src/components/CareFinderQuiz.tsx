"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  RotateCcw,
  HeartPulse,
  PersonStanding,
  Heart,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { useI18n, localizeServiceName } from "@/lib/i18n";

type NeedType = "medical" | "rehab" | "daily" | "around_clock";
type DurationType = "short_term" | "ongoing";
type CoverageType = "medicare_medicaid" | "private_ltc";

interface Recommendation {
  title: string;
  href: string;
  reason: string;
  badge: string;
  secondaryTitle: string;
  secondaryHref: string;
}

function computeRecommendation(
  need: NeedType,
  duration: DurationType,
  coverage: CoverageType,
): Recommendation {
  const coverageNote =
    coverage === "medicare_medicaid"
      ? "Covered through Medicare, PA Medicaid, or OLTL waiver eligibility — our intake nurses verify benefits for free."
      : "Flexible Private Pay and Long-Term Care insurance scheduling tailored around your family.";

  if (need === "medical") {
    return {
      title: duration === "short_term" ? "Hospital Discharge & Post-Surgical Care" : "Skilled Nursing",
      href: duration === "short_term" ? "/services/post-surgical-care" : "/services/skilled-nursing",
      badge: "Clinical Nursing Match",
      reason: `Licensed Registered Nurses deliver clinical care, wound management, and medication oversight directly at home. ${coverageNote}`,
      secondaryTitle: "Skilled Nursing",
      secondaryHref: "/services/skilled-nursing",
    };
  }
  if (need === "rehab") {
    return {
      title: "Physical & Occupational Therapy",
      href: "/services/physical-therapy",
      badge: "Rehabilitation Match",
      reason: `In-home licensed therapists rebuild strength, balance, and daily living independence without clinic travel. ${coverageNote}`,
      secondaryTitle: "Occupational Therapy",
      secondaryHref: "/services/occupational-therapy",
    };
  }
  if (need === "around_clock") {
    return {
      title: "Live-In & 24-Hour Care",
      href: "/services/live-in-care",
      badge: "Continuous Support Match",
      reason: `Dedicated day-and-night supervision and safety monitoring so your loved one stays safely at home. ${coverageNote}`,
      secondaryTitle: "Respite Care",
      secondaryHref: "/services/respite-care",
    };
  }
  return {
    title: duration === "short_term" ? "Respite Care Services" : "Home Health Aide / CNA / Direct Care Worker",
    href: duration === "short_term" ? "/services/respite-care" : "/services/personal-care",
    badge: "Personal Care Match",
    reason: `Certified aides assist with bathing, grooming, meals, errands, and warm companionship. ${coverageNote}`,
    secondaryTitle: "Companion Care Services",
    secondaryHref: "/services/companion-care",
  };
}

export default function CareFinderQuiz() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [need, setNeed] = useState<NeedType | null>(null);
  const [duration, setDuration] = useState<DurationType | null>(null);
  const [coverage, setCoverage] = useState<CoverageType | null>(null);
  const { lang, t } = useI18n();

  const reset = () => {
    setStep(1);
    setNeed(null);
    setDuration(null);
    setCoverage(null);
  };

  const result =
    need && duration && coverage ? computeRecommendation(need, duration, coverage) : null;

  return (
    <div className="mb-16 rounded-3xl border border-border bg-card shadow-xl overflow-hidden glass-edge">
      <div className="h-1.5 bg-gradient-to-r from-[#b81422] via-[#2563eb] to-[#0d9488]" />

      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-extrabold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              {t({
                en: "30-Second Care Finder",
                es: "Buscador de Cuidado en 30 Segundos",
                fr: "Trouvez Votre Soin en 30 Secondes",
                de: "30-Sekunden-Pflegefinder",
              })}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t({
                en: "Which Care Program Fits Best?",
                es: "¿Qué Programa de Cuidado Se Adapta Mejor?",
                fr: "Quel Programme Vous Convient le Mieux ?",
                de: "Welches Pflegeprogramm Passt am Besten?",
              })}
            </h2>
          </div>

          {step > 1 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-secondary/70 hover:bg-secondary text-xs font-bold text-foreground transition-colors cursor-pointer self-start"
            >
              <RotateCcw className="w-3.5 h-3.5" />{" "}
              {t({ en: "Start Over", es: "Reiniciar", fr: "Recommencer", de: "Neu Starten" })}
            </button>
          )}
        </div>

        {/* Step Indicator */}
        {step <= 3 && (
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  n <= step ? "bg-gradient-to-r from-[#184a99] to-[#c21825]" : "bg-secondary"
                }`}
              />
            ))}
            <span className="text-xs font-bold text-muted-foreground ml-2">Step {step} of 3</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="q1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm sm:text-base font-bold text-foreground mb-4">
                1. What kind of support is your loved one looking for?
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  {
                    id: "medical" as NeedType,
                    label: "Medical & Nursing Care",
                    sub: "Wounds, meds, IVs, chronic care",
                    icon: HeartPulse,
                    style: "text-[#c21825] bg-red-50 dark:bg-red-950/50",
                  },
                  {
                    id: "rehab" as NeedType,
                    label: "Therapy & Mobility Rehab",
                    sub: "Walking, strength, speech, OT",
                    icon: PersonStanding,
                    style: "text-[#184a99] bg-blue-50 dark:bg-blue-950/50",
                  },
                  {
                    id: "daily" as NeedType,
                    label: "Personal & Daily Living",
                    sub: "Bathing, meals, errands, respite",
                    icon: Heart,
                    style: "text-teal-700 bg-teal-50 dark:bg-teal-950/50",
                  },
                  {
                    id: "around_clock" as NeedType,
                    label: "24/7 or Live-In Supervision",
                    sub: "Day & night continuous safety",
                    icon: Clock,
                    style: "text-amber-700 bg-amber-50 dark:bg-amber-950/50",
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setNeed(opt.id);
                        setStep(2);
                      }}
                      className="text-left p-4 rounded-2xl border border-border bg-background hover:border-primary/60 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${opt.style}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <p className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                        {opt.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{opt.sub}</p>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="q2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm sm:text-base font-bold text-foreground mb-4">
                2. Is this short-term recovery or ongoing support?
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setDuration("short_term");
                    setStep(3);
                  }}
                  className="text-left p-5 rounded-2xl border border-border bg-background hover:border-primary/60 hover:shadow-md transition-all cursor-pointer"
                >
                  <p className="font-extrabold text-base text-foreground">
                    Short-Term Recovery or Respite
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Returning home after a hospital stay, surgery, or giving a family caregiver temporary relief.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDuration("ongoing");
                    setStep(3);
                  }}
                  className="text-left p-5 rounded-2xl border border-border bg-background hover:border-primary/60 hover:shadow-md transition-all cursor-pointer"
                >
                  <p className="font-extrabold text-base text-foreground">
                    Ongoing / Long-Term Home Care
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Consistent weekly or daily visits to manage a chronic condition or age safely at home.
                  </p>
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="q3"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm sm:text-base font-bold text-foreground mb-4">
                3. How do you expect to cover care?
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setCoverage("medicare_medicaid");
                    setStep(4);
                  }}
                  className="text-left p-5 rounded-2xl border border-border bg-background hover:border-primary/60 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2 font-extrabold text-base text-foreground">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    Medicare, PA Medicaid, or OLTL Waiver
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Reliant is Medicare &amp; Medicaid certified and authorized across 49 PA counties.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCoverage("private_ltc");
                    setStep(4);
                  }}
                  className="text-left p-5 rounded-2xl border border-border bg-background hover:border-primary/60 hover:shadow-md transition-all cursor-pointer"
                >
                  <p className="font-extrabold text-base text-foreground">
                    Private Pay / Long-Term Care Insurance / Unsure
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Our coordinators will review all available options with you during a free consultation.
                  </p>
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-gradient-to-br from-blue-50/90 via-background to-rose-50/50 dark:from-blue-950/35 dark:via-background dark:to-rose-950/25 border border-primary/25 p-6 sm:p-7"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {result.badge}
                  </span>
                  <h3 className="text-2xl font-extrabold text-foreground">
                    {t({ en: "Recommended:", es: "Recomendado:", fr: "Recommandé :", de: "Empfohlen:" })}{" "}
                    {localizeServiceName(result.title, lang)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.reason}</p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(result.title)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] text-white font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    {t({
                      en: "Request This Care",
                      es: "Solicitar Este Cuidado",
                      fr: "Demander Ce Soin",
                      de: "Pflege Anfragen",
                    })}{" "}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={result.href}
                    className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full border border-border bg-card hover:bg-secondary text-foreground font-bold text-xs transition-colors"
                  >
                    {t({
                      en: "Read Program Details",
                      es: "Ver Detalles del Programa",
                      fr: "Voir les Détails",
                      de: "Programmdetails",
                    })}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

