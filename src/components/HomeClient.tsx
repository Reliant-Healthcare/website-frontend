"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  PersonStanding,
  Brain,
  UserCheck,
  Heart,
  MessageCircle,
  Users,
  Home as HomeIcon,
  Stethoscope,
  Clock,
  ShieldCheck,
  Phone,
  Sparkles,
  Award,
  MapPin,
  Briefcase,
  BadgeDollarSign,
  ClipboardCheck,
  CalendarHeart,
  FileCheck2,
} from "lucide-react";
import ServiceAreaSection, { PA_SERVICED_COUNTIES } from "@/components/ServiceAreaSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import SectionDivider from "@/components/SectionDivider";
import { FadeIn, StaggerGrid, StaggerItem, AnimatedCounter } from "@/components/MotionPrimitives";
import { SERVICE_THEMES, type ServiceThemeKey } from "@/lib/services-data";
import { useI18n, localizeServiceName, type LocalizedText } from "@/lib/i18n";

const FLAGSHIP_PHOTO_SERVICES: {
  title: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  image: string;
  link: string;
  badge: LocalizedText;
  accentBar: string;
  badgeColor: string;
  icon: React.ReactNode;
}[] = [
  {
    title: "Skilled Nursing",
    subtitle: {
      en: "RN & LPN Clinical Care",
      es: "Atención Clínica RN y LPN",
      fr: "Soins Cliniques RN & LPN",
      de: "Klinische RN/LPN-Pflege",
    },
    description: {
      en: "Hospital-grade wound care, IV therapy, medication management, and chronic disease monitoring delivered with warmth in your home.",
      es: "Cuidado de heridas, terapia intravenosa, manejo de medicamentos y monitoreo de enfermedades crónicas en la calidez de su hogar.",
      fr: "Soins des plaies, thérapie IV, gestion des médicaments et suivi des maladies chroniques avec chaleur à domicile.",
      de: "Wundversorgung auf Klinikniveau, Infusionstherapie, Medikamentenmanagement und Verlaufskontrolle direkt bei Ihnen zu Hause.",
    },
    image: "/images/skilled_nursing.png",
    link: "/services/skilled-nursing",
    badge: { en: "Clinical Care", es: "Atención Clínica", fr: "Soins Cliniques", de: "Klinische Pflege" },
    accentBar: "from-[#b81422] to-rose-500",
    badgeColor: "bg-[#c21825] text-white",
    icon: <HeartPulse className="w-5 h-5" />,
  },
  {
    title: "Physical Therapy",
    subtitle: {
      en: "Mobility & Strength Rehab",
      es: "Movilidad y Rehabilitación Física",
      fr: "Rééducation Mobilité & Force",
      de: "Mobilitäts- & Kraft-Reha",
    },
    description: {
      en: "One-on-one post-surgical, orthopedic, and balance rehabilitation programs tailored to restore strength, confidence, and independence.",
      es: "Programas personalizados de rehabilitación postquirúrgica, ortopédica y de equilibrio para recuperar fuerza e independencia.",
      fr: "Programmes personnalisés de rééducation post-opératoire, orthopédique et d'équilibre pour retrouver autonomie et force.",
      de: "Individuelle Reha nach Operationen, orthopädischen Eingriffen und zur Sturzprävention für neue Kraft und Selbstständigkeit.",
    },
    image: "/images/physical_therapy.png",
    link: "/services/physical-therapy",
    badge: { en: "Rehabilitation", es: "Rehabilitación", fr: "Rééducation", de: "Rehabilitation" },
    accentBar: "from-[#184a99] to-sky-500",
    badgeColor: "bg-[#184a99] text-white",
    icon: <PersonStanding className="w-5 h-5" />,
  },
  {
    title: "Personal Care (HHA / CNA / DCW)",
    subtitle: {
      en: "Certified Daily Living Support",
      es: "Apoyo Diario Certificado",
      fr: "Soutien Quotidien Certifié",
      de: "Zertifizierte Alltagshilfe",
    },
    description: {
      en: "Compassionate certified aides supporting bathing, grooming, mobility, meal prep, and dignity at home — from a few hours to full days.",
      es: "Asistentes certificados que ayudan con baño, aseo, movilidad, comidas y dignidad en casa — desde algunas horas hasta días completos.",
      fr: "Aides certifiés accompagnant la toilette, les repas, la mobilité et la dignité à domicile — quelques heures ou à temps plein.",
      de: "Einfühlsame zertifizierte Pflegekräfte helfen bei Körperpflege, Mahlzeiten, Mobilität und Würde zu Hause.",
    },
    image: "/images/personal_care.png",
    link: "/services/personal-care",
    badge: { en: "Personal Care", es: "Cuidado Personal", fr: "Soins Personnels", de: "Körperpflege" },
    accentBar: "from-teal-600 to-emerald-500",
    badgeColor: "bg-teal-600 text-white",
    icon: <Heart className="w-5 h-5" />,
  },
];

const COMPACT_SERVICES: {
  title: string;
  description: LocalizedText;
  icon: React.ReactNode;
  link: string;
  theme: ServiceThemeKey;
  category: LocalizedText;
}[] = [
  {
    title: "Occupational Therapy",
    description: {
      en: "Regain independence in daily living skills and adapt your home safely.",
      es: "Recupere la independencia en actividades diarias y adapte su hogar con seguridad.",
      fr: "Retrouvez votre autonomie quotidienne et adaptez votre domicile en sécurité.",
      de: "Gewinnen Sie Alltagskompetenz zurück und gestalten Sie Ihr Zuhause sicher.",
    },
    icon: <Brain className="h-5 w-5" />,
    link: "/services/occupational-therapy",
    theme: "violet",
    category: { en: "Rehab", es: "Terapia", fr: "Rééducation", de: "Reha" },
  },
  {
    title: "Speech Therapy",
    description: {
      en: "Licensed therapy for speech, voice, language, and swallowing recovery.",
      es: "Terapia certificada para el habla, voz, lenguaje y recuperación al tragar.",
      fr: "Thérapie agréée pour la parole, la voix, le langage et la déglutition.",
      de: "Zertifizierte Therapie für Sprache, Stimme, Kommunikation und Schlucken.",
    },
    icon: <MessageCircle className="h-5 w-5" />,
    link: "/services/speech-therapy",
    theme: "sky",
    category: { en: "Rehab", es: "Terapia", fr: "Rééducation", de: "Reha" },
  },
  {
    title: "Medical Social Services",
    description: {
      en: "Counseling, emotional support, and vital community resource navigation.",
      es: "Consejería, apoyo emocional y guía sobre recursos comunitarios esenciales.",
      fr: "Soutien psychologique, écoute et orientation vers les ressources locales.",
      de: "Beratung, emotionale Begleitung und Vermittlung sozialer Hilfsangebote.",
    },
    icon: <UserCheck className="h-5 w-5" />,
    link: "/services/medical-social-services",
    theme: "teal",
    category: { en: "Clinical", es: "Clínico", fr: "Clinique", de: "Klinisch" },
  },
  {
    title: "Hospital Discharge Care",
    description: {
      en: "Smooth hospital-to-home post-surgical recovery to prevent readmission.",
      es: "Transición segura del hospital al hogar tras cirugía para evitar reingresos.",
      fr: "Transition sereine de l'hôpital au domicile pour éviter les réadmissions.",
      de: "Sicherer Übergang von der Klinik nach Hause nach Operationen.",
    },
    icon: <Stethoscope className="h-5 w-5" />,
    link: "/services/post-surgical-care",
    theme: "indigo",
    category: { en: "Recovery", es: "Recuperación", fr: "Récupération", de: "Nachsorge" },
  },
  {
    title: "Companion Care",
    description: {
      en: "Friendly conversation, errands, mealtime company, and daily safety checks.",
      es: "Conversación amena, mandados, compañía en comidas y supervisión diaria.",
      fr: "Échanges chaleureux, courses, repas partagés et vigilance quotidienne.",
      de: "Herzliche Gesellschaft, Besorgungen, Mahlzeiten und tägliche Sicherheit.",
    },
    icon: <Users className="h-5 w-5" />,
    link: "/services/companion-care",
    theme: "amber",
    category: { en: "Daily Support", es: "Apoyo Diario", fr: "Quotidien", de: "Alltagshilfe" },
  },
  {
    title: "Homemaking Assistance",
    description: {
      en: "Light housekeeping, laundry, nutritious meals, and grocery errands.",
      es: "Limpieza ligera, lavandería, comidas nutritivas y compras del supermercado.",
      fr: "Entretien léger, lessive, repas nutritifs et courses ménagères.",
      de: "Leichte Hausarbeit, Wäsche, gesunde Mahlzeiten und Einkäufe.",
    },
    icon: <HomeIcon className="h-5 w-5" />,
    link: "/services/homemaking",
    theme: "emerald",
    category: { en: "Home Help", es: "Hogar", fr: "Domicile", de: "Haushalt" },
  },
  {
    title: "Live-In & 24-Hour Care",
    description: {
      en: "Continuous day-and-night supervision through shifts or live-in caregivers.",
      es: "Supervisión continua día y noche con turnos o cuidadores internos.",
      fr: "Présence continue jour et nuit par équipes ou auxiliaire à domicile.",
      de: "Durchgehende Tag-und-Nacht-Betreuung im Schicht- oder Live-In-Modell.",
    },
    icon: <Clock className="h-5 w-5" />,
    link: "/services/live-in-care",
    theme: "orange",
    category: { en: "24/7 Care", es: "24/7", fr: "24h/24", de: "24/7 Pflege" },
  },
  {
    title: "Respite Care",
    description: {
      en: "Trusted temporary relief so primary family caregivers can rest and recharge.",
      es: "Alivio temporal confiable para que los cuidadores familiares descansen.",
      fr: "Relais temporaire fiable pour permettre aux aidants de se reposer.",
      de: "Verlässliche Entlastung, damit pflegende Angehörige neue Kraft schöpfen.",
    },
    icon: <ShieldCheck className="h-5 w-5" />,
    link: "/services/respite-care",
    theme: "green",
    category: { en: "Family Relief", es: "Relevo", fr: "Répit", de: "Entlastung" },
  },
];

const CARE_JOURNEY_STEPS = [
  {
    number: "01",
    title: {
      en: "Free Consultation & Coverage Check",
      es: "Consulta Gratuita y Verificación",
      fr: "Consultation Gratuite & Vérification",
      de: "Kostenlose Beratung & Kostenprüfung",
    },
    description: {
      en: "Call our intake nurses or submit a quick online request. We verify Medicare, PA Medicaid, OLTL waiver, or Private Pay eligibility at no cost.",
      es: "Llame a nuestras enfermeras o envíe una solicitud en línea. Verificamos Medicare, Medicaid de PA, OLTL o pago privado sin costo.",
      fr: "Appelez nos infirmières ou envoyez une demande en ligne. Nous vérifions Medicare, Medicaid PA, OLTL ou paiement privé gratuitement.",
      de: "Rufen Sie unsere Pflegekräfte an oder senden Sie eine Anfrage. Wir prüfen Medicare, PA Medicaid, OLTL oder Privatzahlung kostenlos.",
    },
    icon: Phone,
    gradient: "from-[#b81422] to-rose-500",
    bgTint: "bg-red-50 dark:bg-red-950/40 text-[#c21825] dark:text-rose-400",
  },
  {
    number: "02",
    title: {
      en: "In-Home Assessment & Physician Plan",
      es: "Evaluación en el Hogar y Plan Médico",
      fr: "Évaluation à Domicile & Plan Médical",
      de: "Hausbesuch & Ärztlicher Pflegeplan",
    },
    description: {
      en: "A licensed clinician visits your home, evaluates clinical and personal goals, and coordinates directly with your doctor to finalize your care plan.",
      es: "Un profesional visita su hogar, evalúa sus metas clínicas y coordina directamente con su médico para finalizar su plan de cuidado.",
      fr: "Un clinicien agréé visite votre domicile, évalue vos objectifs et coordonne directement avec votre médecin.",
      de: "Eine Fachkraft besucht Sie zu Hause, bespricht Ihre Ziele und stimmt den Pflegeplan direkt mit Ihrem Arzt ab.",
    },
    icon: ClipboardCheck,
    gradient: "from-[#184a99] to-sky-500",
    bgTint: "bg-blue-50 dark:bg-blue-950/40 text-[#184a99] dark:text-sky-400",
  },
  {
    number: "03",
    title: {
      en: "Dedicated Care Team Begins at Home",
      es: "Su Equipo Inicia la Atención en Casa",
      fr: "Votre Équipe Débute les Soins",
      de: "Ihr Pflegeteam Startet zu Hause",
    },
    description: {
      en: "Your vetted, background-checked nurse, therapist, or caregiver begins scheduled visits — backed by our 24/7 urgent after-hours support line.",
      es: "Su enfermera, terapeuta o cuidador verificado comienza las visitas programadas — respaldado por nuestra línea urgente 24/7.",
      fr: "Votre infirmière, thérapeute ou aide-soignant vérifié débute les visites — avec notre ligne d'urgence 24h/24.",
      de: "Ihre geprüfte Pflegekraft oder Ihr Therapeut beginnt die Besuche — unterstützt durch unsere 24/7-Notfallhotline.",
    },
    icon: CalendarHeart,
    gradient: "from-teal-600 to-emerald-500",
    bgTint: "bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400",
  },
];

const trustHighlights: { text: LocalizedText; color: string }[] = [
  {
    text: {
      en: "Licensed, bonded, and insured professionals",
      es: "Profesionales con licencia, fianza y seguro completo",
      fr: "Professionnels agréés, cautionnés et assurés",
      de: "Zugelassene, geprüfte und voll versicherte Fachkräfte",
    },
    color: "text-[#c21825] dark:text-rose-400 bg-red-50 dark:bg-red-950/50",
  },
  {
    text: {
      en: "Personalized care plans tailored to individual needs",
      es: "Planes de atención personalizados según cada necesidad",
      fr: "Plans de soins personnalisés selon chaque besoin",
      de: "Individuelle Pflegepläne nach Ihren Bedürfnissen",
    },
    color: "text-[#184a99] dark:text-sky-400 bg-blue-50 dark:bg-blue-950/50",
  },
  {
    text: {
      en: "Available 24/7 for emergency & after-hours support",
      es: "Disponibles 24/7 para emergencias fuera de horario",
      fr: "Disponibles 24h/24 pour les urgences hors horaires",
      de: "24/7 erreichbar für dringende Anliegen außerhalb der Bürozeiten",
    },
    color: "text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50",
  },
  {
    text: {
      en: "Rigorous background screening and continuous clinical training",
      es: "Estricta verificación de antecedentes y capacitación continua",
      fr: "Vérification stricte des antécédents et formation continue",
      de: "Strenge Sicherheitsprüfungen und laufende klinische Schulungen",
    },
    color: "text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/50",
  },
  {
    text: {
      en: "Seamless coordination directly with your physician",
      es: "Coordinación directa y fluida con su médico de cabecera",
      fr: "Coordination fluide et directe avec votre médecin",
      de: "Nahtlose Abstimmung direkt mit Ihrem behandelnden Arzt",
    },
    color: "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50",
  },
];

const COVERAGE_BADGES: { label: LocalizedText; sub: LocalizedText; color: string }[] = [
  {
    label: { en: "Medicare Certified", es: "Certificado Medicare", fr: "Certifié Medicare", de: "Medicare-zertifiziert" },
    sub: { en: "Federal Home Health", es: "Salud Federal en el Hogar", fr: "Santé Fédérale", de: "Bundes-Pflegezulassung" },
    color: "text-[#184a99] dark:text-sky-400 bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800/60",
  },
  {
    label: { en: "PA Medicaid Certified", es: "Certificado Medicaid PA", fr: "Certifié Medicaid PA", de: "PA-Medicaid-zertifiziert" },
    sub: { en: "Commonwealth Approved", es: "Aprobado por Pensilvania", fr: "Approuvé Pennsylvanie", de: "Staatlich anerkannt" },
    color: "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/60",
  },
  {
    label: { en: "OLTL Waivers", es: "Programas OLTL", fr: "Programmes OLTL", de: "OLTL-Programme" },
    sub: { en: "49 Authorized Counties", es: "49 Condados Autorizados", fr: "49 Comtés Autorisés", de: "49 Zugelassene Countys" },
    color: "text-[#c21825] dark:text-rose-400 bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800/60",
  },
  {
    label: { en: "Private Pay & LTC", es: "Pago Privado y LTC", fr: "Paiement Privé & LTC", de: "Privat & Pflegeversicherung" },
    sub: { en: "Flexible Care Plans", es: "Horarios Flexibles", fr: "Horaires Flexibles", de: "Flexible Pflegepläne" },
    color: "text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/50 border-violet-200 dark:border-violet-800/60",
  },
];

export default function HomeClient() {
  const router = useRouter();
  const { lang, t } = useI18n();
  const [heroMode, setHeroMode] = useState<"care" | "career">("care");
  const [selectedCounty, setSelectedCounty] = useState("Delaware");
  const [selectedService, setSelectedService] = useState("Skilled Nursing");
  const [selectedDept, setSelectedDept] = useState("Skilled Nursing");

  const handleCareMatch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(
      `/contact?county=${encodeURIComponent(selectedCounty)}&subject=${encodeURIComponent(selectedService)}`,
    );
  };

  const handleCareerMatch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/careers?department=${encodeURIComponent(selectedDept)}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── HERO BANNER ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-hero-mesh pt-12 pb-24 lg:pt-16 lg:pb-28">
        <div className="pointer-events-none absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-blue-500/15 dark:bg-blue-500/20 blur-3xl animate-pulse-glow" />
        <div className="pointer-events-none absolute top-1/3 -right-24 w-[400px] h-[400px] rounded-full bg-rose-500/15 dark:bg-rose-500/20 blur-3xl animate-pulse-glow" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 xl:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-card/90 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-bold text-primary shadow-sm mb-5"
              >
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#c21825] animate-pulse" />
                <span>
                  {t({
                    en: "Over 18 Years of Clinical Excellence",
                    es: "Más de 18 Años de Excelencia Clínica",
                    fr: "Plus de 18 Ans d'Excellence Clinique",
                    de: "Über 18 Jahre Klinische Exzellenz",
                  })}
                </span>
                <span className="hidden sm:inline text-border">•</span>
                <span className="hidden sm:inline text-emerald-600 dark:text-emerald-400">
                  {t({
                    en: "Medicare & Medicaid Certified",
                    es: "Certificados Medicare y Medicaid",
                    fr: "Certifié Medicare & Medicaid",
                    de: "Medicare & Medicaid Zertifiziert",
                  })}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-foreground mb-5 leading-[1.07]"
              >
                {t({
                  en: "Compassionate Care in the",
                  es: "Cuidado Compasivo en la",
                  fr: "Des Soins Bienveillants dans le",
                  de: "Einfühlsame Pflege im",
                })}{" "}
                <span className="font-editorial text-gradient-brand pr-1">
                  {t({
                    en: "Comfort",
                    es: "Comodidad",
                    fr: "Confort",
                    de: "Komfort",
                  })}
                </span>{" "}
                {t({
                  en: "of Your Home",
                  es: "de Su Hogar",
                  fr: "de Votre Foyer",
                  de: "Ihres Zuhauses",
                })}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="text-base sm:text-lg text-muted-foreground mb-7 leading-relaxed max-w-xl"
              >
                {t({
                  en: "Skilled nursing, rehabilitative therapy, and certified home care across 49 Pennsylvania counties — brought straight to your doorstep by licensed professionals.",
                  es: "Enfermería especializada, terapia de rehabilitación y cuidado personal certificado en 49 condados de Pensilvania — directamente en su hogar.",
                  fr: "Soins infirmiers spécialisés, rééducation et aide à domicile certifiée dans 49 comtés de Pennsylvanie — directement chez vous.",
                  de: "Fachkrankenpflege, Rehabilitationstherapie und zertifizierte häusliche Pflege in 49 Countys von Pennsylvania — direkt bei Ihnen zu Hause.",
                })}
              </motion.p>

              {/* 2-Tab Quick-Start Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="rounded-3xl border border-border bg-card/95 dark:bg-slate-900/90 backdrop-blur-xl shadow-2xl shadow-blue-950/10 p-5 sm:p-6 max-w-xl"
              >
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-secondary/80 mb-5">
                  <button
                    type="button"
                    onClick={() => setHeroMode("care")}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      heroMode === "care"
                        ? "bg-card text-foreground shadow-sm ring-1 ring-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <HeartPulse className="w-4 h-4 text-[#c21825] dark:text-rose-400" />
                    <span>
                      {t({ en: "Find Home Care", es: "Buscar Cuidado", fr: "Trouver des Soins", de: "Pflege Finden" })}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroMode("career")}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      heroMode === "career"
                        ? "bg-card text-foreground shadow-sm ring-1 ring-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Briefcase className="w-4 h-4 text-[#184a99] dark:text-sky-400" />
                    <span>
                      {t({ en: "Join Our Team", es: "Únete al Equipo", fr: "Rejoindre l'Équipe", de: "Karriere bei Uns" })}
                    </span>
                  </button>
                </div>

                {heroMode === "care" ? (
                  <form onSubmit={handleCareMatch} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                          {t({ en: "Your PA County", es: "Su Condado en PA", fr: "Votre Comté PA", de: "Ihr PA-County" })}
                        </label>
                        <select
                          value={selectedCounty}
                          onChange={(e) => setSelectedCounty(e.target.value)}
                          className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          {PA_SERVICED_COUNTIES.map((c) => (
                            <option key={c.name} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                          {t({ en: "Care Service Needed", es: "Servicio Necesario", fr: "Service Souhaité", de: "Benötigte Pflege" })}
                        </label>
                        <select
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="Skilled Nursing">{localizeServiceName("Skilled Nursing", lang)}</option>
                          <option value="Physical Therapy">{localizeServiceName("Physical Therapy", lang)}</option>
                          <option value="Occupational Therapy">{localizeServiceName("Occupational Therapy", lang)}</option>
                          <option value="Speech Therapy">{localizeServiceName("Speech Therapy", lang)}</option>
                          <option value="Personal Care / Home Health Aide">{localizeServiceName("Personal Care (HHA / CNA / DCW)", lang)}</option>
                          <option value="Hospital Discharge & Post-Surgical Care">{localizeServiceName("Hospital Discharge & Post-Surgical Care", lang)}</option>
                          <option value="Live-In & 24-Hour Care">{localizeServiceName("Live-In & 24-Hour Care", lang)}</option>
                          <option value="Companion Care Services">{localizeServiceName("Companion Care Services", lang)}</option>
                          <option value="Homemaking & Household Assistance">{localizeServiceName("Homemaking & Household Assistance", lang)}</option>
                          <option value="Respite Care">{localizeServiceName("Respite Care", lang)}</option>
                          <option value="Medical Social Services">{localizeServiceName("Medical Social Services", lang)}</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        {t({
                          en: `OLTL-authorized in ${selectedCounty} County`,
                          es: `Autorizado OLTL en ${selectedCounty}`,
                          fr: `Autorisé OLTL à ${selectedCounty}`,
                          de: `OLTL-zugelassen in ${selectedCounty}`,
                        })}
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] hover:from-[#9d101c] hover:to-[#c21825] px-6 py-2.5 text-sm font-extrabold text-white shadow-md shadow-red-900/20 hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
                      >
                        {t({ en: "Request Care Match", es: "Solicitar Cuidado", fr: "Demander des Soins", de: "Pflege Anfragen" })}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleCareerMatch} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                        {t({
                          en: "Select Your Specialty / Department",
                          es: "Seleccione su Especialidad",
                          fr: "Choisissez Votre Spécialité",
                          de: "Fachbereich Auswählen",
                        })}
                      </label>
                      <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="Skilled Nursing">{localizeServiceName("Skilled Nursing", lang)} (RN / LPN)</option>
                        <option value="Therapy">
                          {t({
                            en: "Physical, Occupational & Speech Therapy",
                            es: "Terapia Física, Ocupacional y del Habla",
                            fr: "Physiothérapie, Ergothérapie & Orthophonie",
                            de: "Physio-, Ergo- & Sprachtherapie",
                          })}
                        </option>
                        <option value="Caregiving">{localizeServiceName("Personal Care (HHA / CNA / DCW)", lang)}</option>
                        <option value="Social Services">{localizeServiceName("Medical Social Services", lang)}</option>
                        <option value="Administration">
                          {t({
                            en: "Administration & Care Coordination",
                            es: "Administración y Coordinación",
                            fr: "Administration & Coordination",
                            de: "Verwaltung & Pflegekoordination",
                          })}
                        </option>
                      </select>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <BadgeDollarSign className="w-4 h-4 shrink-0" />
                        {t({
                          en: "Top PA pay · Health insurance · Paid overtime",
                          es: "Excelente pago · Seguro médico · Horas extra",
                          fr: "Meilleurs salaires PA · Assurance santé",
                          de: "Top-Bezahlung · Krankenversicherung · Überstunden",
                        })}
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#184a99] to-[#2563eb] hover:from-[#123a7a] hover:to-[#1d4ed8] px-6 py-2.5 text-sm font-extrabold text-white shadow-md shadow-blue-900/20 hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
                      >
                        {t({ en: "View Open Roles", es: "Ver Vacantes", fr: "Voir les Offres", de: "Offene Stellen" })}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="mt-6 flex flex-wrap items-center gap-6 text-sm text-muted-foreground"
              >
                <a
                  href="tel:6105341414"
                  className="inline-flex items-center gap-2 font-bold text-foreground hover:text-primary transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-medium text-muted-foreground leading-none">
                      {t({
                        en: "Free Nurse Consultation",
                        es: "Consulta Gratuita de Enfermería",
                        fr: "Consultation Gratuite",
                        de: "Kostenlose Pflegeberatung",
                      })}
                    </span>
                    <span className="text-base">610-534-1414</span>
                  </span>
                </a>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    NPI #1609011956 ·{" "}
                    {t({ en: "24/7 Urgent Line", es: "Línea Urgente 24/7", fr: "Ligne Urgente 24h/24", de: "24/7-Notfallhotline" })}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Hero Layered Photo Collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="lg:col-span-5 xl:col-span-6 relative"
            >
              <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-[#184a99]/30 via-transparent to-[#c21825]/30 blur-2xl" />

              <div className="relative h-[350px] sm:h-[450px] lg:h-[540px] w-full rounded-[2rem] overflow-hidden shadow-2xl border-2 border-white/80 dark:border-slate-700/80">
                <img
                  src="/images/hero_home.png"
                  alt="Home health nurse caring warmly for patient at home"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091429]/70 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between gap-3 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/50 dark:border-slate-700 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#b81422] to-[#dc2626] text-white flex items-center justify-center shadow-sm shrink-0">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold text-foreground">
                        {t({
                          en: "Trusted Pennsylvania Home Health",
                          es: "Salud en el Hogar Confiable en PA",
                          fr: "Soins à Domicile de Confiance en PA",
                          de: "Vertrauenswürdige Pflege in Pennsylvania",
                        })}
                      </p>
                      <p className="text-[11px] sm:text-xs text-muted-foreground">
                        {t({
                          en: "Registered Nurses, Therapists & Certified Aides",
                          es: "Enfermeras, Terapeutas y Asistentes Certificados",
                          fr: "Infirmières, Thérapeutes & Aides Certifiés",
                          de: "Pflegekräfte, Therapeuten & Zertifizierte Helfer",
                        })}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {t({ en: "Accepting Patients", es: "Aceptando Pacientes", fr: "Nouveaux Patients", de: "Patienten Willkommen" })}
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 absolute -top-5 -left-5 bg-card/95 backdrop-blur-md border border-border rounded-2xl p-2.5 pr-4 shadow-xl animate-float-gentle">
                <div className="w-12 h-12 rounded-xl overflow-hidden border border-border shrink-0">
                  <img
                    src="/images/about_team.png"
                    alt="Reliant clinical team"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-foreground leading-tight">
                    {t({ en: "18+ Years", es: "18+ Años", fr: "18+ Ans", de: "18+ Jahre" })}
                  </p>
                  <p className="text-[11px] text-muted-foreground font-medium">
                    {t({ en: "Serving PA Families", es: "Sirviendo en PA", fr: "Au Service des Familles", de: "Für Familien in PA" })}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2.5 absolute top-8 -right-4 bg-card/95 backdrop-blur-md border border-border rounded-2xl px-4 py-2.5 shadow-xl animate-float-delayed">
                <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/70 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-foreground leading-tight">
                    {t({ en: "49 Counties", es: "49 Condados", fr: "49 Comtés", de: "49 Countys" })}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {t({ en: "OLTL Authorized", es: "Autorizado OLTL", fr: "Autorisé OLTL", de: "OLTL-zugelassen" })}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ACCREDITATION & IMPACT RIBBON BANNER ────────────────────────────── */}
      <section className="relative z-20 -mt-10 px-4">
        <div className="container mx-auto">
          <FadeIn>
            <div className="rounded-3xl bg-brand-banner text-white shadow-2xl shadow-blue-950/20 border border-white/15 p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none" />
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-amber-300" />
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-extrabold leading-none">
                      <AnimatedCounter target={18} suffix="+" />
                    </p>
                    <p className="text-xs sm:text-sm text-blue-100/85 mt-1 font-medium">
                      {t({ en: "Years of Excellence", es: "Años de Excelencia", fr: "Ans d'Excellence", de: "Jahre Exzellenz" })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-sky-300" />
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-extrabold leading-none">
                      <AnimatedCounter target={49} />
                    </p>
                    <p className="text-xs sm:text-sm text-blue-100/85 mt-1 font-medium">
                      {t({ en: "PA Counties Covered", es: "Condados en PA", fr: "Comtés Couverts", de: "Countys in PA" })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <HeartPulse className="w-6 h-6 text-rose-300" />
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-extrabold leading-none">
                      <AnimatedCounter target={11} />
                    </p>
                    <p className="text-xs sm:text-sm text-blue-100/85 mt-1 font-medium">
                      {t({ en: "Specialized Care Programs", es: "Programas de Cuidado", fr: "Programmes de Soins", de: "Pflegeprogramme" })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-extrabold leading-none">24/7</p>
                    <p className="text-xs sm:text-sm text-blue-100/85 mt-1 font-medium">
                      {t({ en: "Urgent Care Support", es: "Apoyo de Urgencia", fr: "Soutien d'Urgence", de: "Notfallbetreuung" })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Insurance & Accepted Payers Trust Strip */}
          <FadeIn delay={0.08} className="mt-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {COVERAGE_BADGES.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-xs ${item.color}`}
                >
                  <FileCheck2 className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold truncate">{t(item.label)}</p>
                    <p className="text-[11px] opacity-80 truncate">{t(item.sub)}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── EDITORIAL PHOTO BENTO SERVICES SHOWCASE ─────────────────────────── */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/60 text-[#c21825] dark:text-rose-400 text-xs sm:text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              {t({
                en: "Complete Home Healthcare Portfolio",
                es: "Portafolio Completo de Salud en el Hogar",
                fr: "Gamme Complète de Soins à Domicile",
                de: "Umfassendes Pflege- & Therapieangebot",
              })}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4 tracking-tight">
              {t({
                en: "Comprehensive",
                es: "Servicios Integrales de",
                fr: "Soins Complets de",
                de: "Ganzheitliche",
              })}{" "}
              <span className="font-editorial text-gradient-brand">
                {t({
                  en: "Healthcare",
                  es: "Salud en el Hogar",
                  fr: "Santé à Domicile",
                  de: "Gesundheitsversorgung",
                })}
              </span>{" "}
              {lang === "en" ? "Services" : ""}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t({
                en: "Tailored medical, rehabilitative, and personal care programs designed to restore independence and improve your quality of life at home.",
                es: "Programas médicos, de rehabilitación y cuidado personal diseñados para mejorar su calidad de vida en casa.",
                fr: "Programmes médicaux, de rééducation et d'aide à la personne conçus pour préserver votre autonomie chez vous.",
                de: "Maßgeschneiderte medizinische, therapeutische und persönliche Pflegeprogramme für mehr Lebensqualität zu Hause.",
              })}
            </p>
          </FadeIn>

          {/* Row 1: 3 Flagship Photo Cards */}
          <StaggerGrid className="grid md:grid-cols-3 gap-6 mb-7">
            {FLAGSHIP_PHOTO_SERVICES.map((svc) => (
              <StaggerItem key={svc.title}>
                <Link
                  href={svc.link}
                  className="group relative flex flex-col justify-end h-[360px] sm:h-[400px] rounded-3xl overflow-hidden border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5"
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081326] via-[#081326]/60 to-transparent" />
                  <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${svc.accentBar}`} />

                  <div className="relative z-10 p-6 sm:p-7 text-white">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold shadow-md ${svc.badgeColor}`}
                      >
                        {svc.icon}
                        {t(svc.badge)}
                      </span>
                      <span className="text-xs font-semibold text-blue-100/90">{t(svc.subtitle)}</span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-white mb-2 leading-tight">
                      {localizeServiceName(svc.title, lang)}
                    </h3>
                    <p className="text-sm text-slate-200/90 leading-relaxed mb-4 line-clamp-3">
                      {t(svc.description)}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                      {t({ en: "Explore Program", es: "Ver Programa", fr: "Découvrir", de: "Mehr Erfahren" })}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Row 2 & 3: 8 Compact Services */}
          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPACT_SERVICES.map((service) => {
              const style = SERVICE_THEMES[service.theme];
              return (
                <StaggerItem key={service.title}>
                  <Link
                    href={service.link}
                    className={`group relative flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${style.cardHoverBorder}`}
                  >
                    <div
                      className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${style.topBar} opacity-75 group-hover:opacity-100 transition-opacity`}
                    />

                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${style.iconBg} ${style.iconText} ${style.iconHover}`}
                      >
                        {service.icon}
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${style.pillBg} ${style.pillText} ${style.pillBorder}`}
                      >
                        {t(service.category)}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {localizeServiceName(service.title, lang)}
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5 flex-1">
                      {t(service.description)}
                    </p>

                    <div className={`inline-flex items-center text-xs font-extrabold ${style.iconText}`}>
                      {t({ en: "Learn More", es: "Más Información", fr: "En Savoir Plus", de: "Details" })}
                      <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <FadeIn delay={0.1} className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground font-bold text-sm transition-all border border-border shadow-xs"
            >
              {t({
                en: "Compare All 11 Care Programs",
                es: "Comparar los 11 Programas de Cuidado",
                fr: "Comparer les 11 Programmes",
                de: "Alle 11 Pflegeprogramme vergleichen",
              })}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── HOW STARTING HOME CARE WORKS (3-STEP VISUAL TIMELINE) ───────────── */}
      <section className="py-24 bg-secondary/45 dark:bg-secondary/20 border-y border-border relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-bold mb-4">
              <ClipboardCheck className="w-4 h-4" />
              {t({
                en: "Simple, Stress-Free Intake",
                es: "Inicio Sencillo y Sin Estrés",
                fr: "Admission Simple et Sereine",
                de: "Unkomplizierter Start",
              })}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4 tracking-tight">
              {t({ en: "How Home Care", es: "Cómo Comienza Su", fr: "Comment Débutent les", de: "So Startet Ihre" })}{" "}
              <span className="font-editorial text-gradient-brand">
                {t({ en: "Starts", es: "Cuidado", fr: "Soins", de: "Pflege" })}
              </span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              {t({
                en: "From your first phone call to your nurse or caregiver arriving at home — we handle the paperwork, physician coordination, and insurance checks for you.",
                es: "Desde su primera llamada hasta la llegada de su enfermera o cuidador — nosotros gestionamos el papeleo, su médico y el seguro.",
                fr: "De votre premier appel à l'arrivée de votre soignant — nous gérons les démarches, votre médecin et l'assurance.",
                de: "Vom ersten Anruf bis zum ersten Besuch — wir übernehmen Formalitäten, Arztabsprachen und Kassenprüfung.",
              })}
            </p>
          </FadeIn>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-14 left-[16%] right-[16%] h-1 rounded-full bg-gradient-to-r from-[#b81422] via-[#184a99] to-teal-500 opacity-30"
            />

            <StaggerGrid className="grid md:grid-cols-3 gap-7 relative z-10">
              {CARE_JOURNEY_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <StaggerItem key={step.number}>
                    <div className="rounded-3xl border border-border bg-card p-7 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all h-full flex flex-col">
                      <div className="flex items-center justify-between mb-6">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} text-white flex items-center justify-center shadow-lg`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${step.bgTint}`}>
                          {t({ en: `Step ${step.number}`, es: `Paso ${step.number}`, fr: `Étape ${step.number}`, de: `Schritt ${step.number}` })}
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold text-foreground mb-3">{t(step.title)}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {t(step.description)}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* ── WHY FAMILIES TRUST RELIANT ──────────────────────────────────────── */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative">
                <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-[#184a99]/25 to-[#c21825]/25 blur-2xl" />
                <div className="relative h-[380px] sm:h-[480px] lg:h-[550px] rounded-[2rem] overflow-hidden shadow-2xl border-2 border-white/70 dark:border-slate-700/70">
                  <img
                    src="/images/why_choose_us.png"
                    alt="Caregiver warmly assisting patient in their home"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091429]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 border border-white/50 dark:border-slate-700 shadow-lg flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#184a99] to-[#2563eb] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                      18+
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-foreground">
                        {t({
                          en: "Accredited Pennsylvania Home Health Agency",
                          es: "Agencia Acreditada de Salud en Pensilvania",
                          fr: "Agence Accréditée en Pennsylvanie",
                          de: "Akkreditierter Pflegedienst in Pennsylvania",
                        })}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t({
                          en: "Trusted by families, hospitals, and physicians for over 18 years",
                          es: "Confianza de familias, hospitales y médicos por más de 18 años",
                          fr: "La confiance des familles, hôpitaux et médecins depuis plus de 18 ans",
                          de: "Seit über 18 Jahren das Vertrauen von Familien, Kliniken und Ärzten",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-primary text-xs font-bold uppercase tracking-wider mb-5">
                <Heart className="w-3.5 h-3.5 text-[#c21825] fill-[#c21825]" />
                {t({
                  en: "The Reliant Difference",
                  es: "La Diferencia Reliant",
                  fr: "La Différence Reliant",
                  de: "Der Reliant-Unterschied",
                })}
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-5 tracking-tight leading-tight">
                {t({ en: "Why Families", es: "Por Qué las Familias", fr: "Pourquoi les Familles Font", de: "Warum Familien" })}{" "}
                <span className="font-editorial text-gradient-brand">
                  {t({ en: "Trust", es: "Confían", fr: "Confiance", de: "Vertrauen" })}
                </span>{" "}
                {t({ en: "Reliant", es: "en Reliant", fr: "à Reliant", de: "auf Reliant" })}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {t({
                  en: "We go above and beyond to ensure our patients receive the highest standard of care from thoroughly vetted, licensed, and genuinely compassionate professionals.",
                  es: "Nos esforzamos al máximo para garantizar que nuestros pacientes reciban el más alto nivel de atención de profesionales verificados y compasivos.",
                  fr: "Nous allons au-delà des attentes pour offrir des soins d'excellence par des professionnels rigoureusement sélectionnés et bienveillants.",
                  de: "Wir geben jeden Tag unser Bestes, damit unsere Patienten erstklassige Pflege durch geprüfte, einfühlsame Fachkräfte erhalten.",
                })}
              </p>

              <ul className="space-y-3.5">
                {trustHighlights.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-card border border-border shadow-xs hover:shadow-md hover:border-primary/35 transition-all"
                  >
                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <span className="text-foreground font-semibold text-sm sm:text-base">
                      {t(item.text)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link
                  href="/about"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
                >
                  {t({ en: "More About Us", es: "Más Sobre Nosotros", fr: "En Savoir Plus", de: "Über Uns" })}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 text-sm font-bold text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {t({ en: "Book Free Assessment", es: "Evaluación Gratuita", fr: "Évaluation Gratuite", de: "Kostenlose Beratung" })}
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* ── PROMOTIONAL CAREERS / HIRING BANNER ─────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#8f0f1d] via-[#b81422] to-[#184a99] p-8 sm:p-12 text-white shadow-2xl">
              <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
              <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-amber-400/20 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider mb-4">
                    <BadgeDollarSign className="w-4 h-4 text-amber-300" />
                    {t({
                      en: "Now Hiring Nurses, Therapists, HHAs & DCWs",
                      es: "Contratando Enfermeras, Terapeutas, HHAs y DCWs",
                      fr: "Recrutement d'Infirmières, Thérapeutes & Aides",
                      de: "Wir suchen Pflegekräfte, Therapeuten & Helfer",
                    })}
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">
                    {t({
                      en: "Build a Rewarding Career with Top Industry Pay & Benefits",
                      es: "Construya una Carrera Gratificante con Excelente Pago y Beneficios",
                      fr: "Bâtissez une Carrière Valorisante avec d'Excellents Avantages",
                      de: "Starten Sie eine Karriere mit Top-Vergütung & Zusatzleistungen",
                    })}
                  </h2>
                  <p className="text-rose-50/90 text-base sm:text-lg max-w-2xl">
                    {t({
                      en: "Join one of Pennsylvania's highest-paying home health agencies — offering competitive compensation, health insurance coverage, paid overtime, and continuous training.",
                      es: "Únase a una de las agencias mejor pagadas de Pensilvania — con compensación competitiva, seguro médico, horas extra pagadas y capacitación continua.",
                      fr: "Rejoignez l'une des agences les mieux rémunérées de Pennsylvanie — salaire compétitif, assurance santé et formation continue.",
                      de: "Werden Sie Teil eines führenden Pflegedienstes in Pennsylvania — mit fairer Bezahlung, Krankenversicherung und Weiterbildung.",
                    })}
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                  <Link
                    href="/careers"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[#8f0f1d] font-extrabold text-sm px-7 shadow-lg hover:bg-rose-50 hover:-translate-y-0.5 transition-all"
                  >
                    {t({ en: "Explore Open Roles", es: "Ver Vacantes Abiertas", fr: "Voir les Offres", de: "Offene Stellen" })}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/careers/apply"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 text-white font-bold text-sm px-7 hover:bg-white/15 transition-colors"
                  >
                    {t({ en: "Start Online Application", es: "Iniciar Solicitud en Línea", fr: "Postuler en Ligne", de: "Online Bewerben" })}
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <ServiceAreaSection />
      <FaqSection />

      {/* ── GRAND FINALE CTA BANNER ─────────────────────────────────────────── */}
      <section className="pb-24 pt-6 relative overflow-hidden bg-brand-banner text-white">
        <SectionDivider fillClass="fill-secondary/45 dark:fill-secondary/20" flip className="-mt-6 mb-14" />
        <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-400/20 blur-3xl animate-pulse-glow pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-rose-500/25 blur-3xl animate-pulse-glow pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold mb-6">
              <Heart className="w-4 h-4 text-rose-300 fill-rose-300" />
              {t({
                en: "Free Care Consultation · Fast Intake",
                es: "Consulta Gratuita · Admisión Rápida",
                fr: "Consultation Gratuite · Admission Rapide",
                de: "Kostenlose Beratung · Schnelle Aufnahme",
              })}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-5 tracking-tight">
              {t({
                en: "Ready to Start Your Care Journey?",
                es: "¿Listo para Comenzar Su Cuidado?",
                fr: "Prêt à Commencer Vos Soins ?",
                de: "Bereit für Ihre Pflege zu Hause?",
              })}
            </h2>
            <p className="text-blue-100/90 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              {t({
                en: "Contact us today for a free consultation. Our care coordinators are ready to help you navigate your options and create the ideal care plan for your family.",
                es: "Contáctenos hoy para una consulta gratuita. Nuestros coordinadores están listos para ayudarle a encontrar el plan ideal para su familia.",
                fr: "Contactez-nous aujourd'hui pour une consultation gratuite. Nos coordinateurs sont prêts à bâtir le plan de soins idéal pour votre famille.",
                de: "Kontaktieren Sie uns noch heute für eine kostenlose Beratung. Unsere Koordinatoren erstellen den idealen Pflegeplan für Ihre Familie.",
              })}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-9 text-sm sm:text-base font-extrabold text-[#102a54] shadow-xl hover:bg-blue-50 hover:-translate-y-0.5 transition-all"
              >
                {t({ en: "Contact Us Now", es: "Contáctenos Ahora", fr: "Contactez-Nous", de: "Jetzt Kontaktieren" })}
                <ArrowRight className="w-4 h-4 text-[#c21825]" />
              </Link>
              <a
                href="tel:6105341414"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-white/70 px-9 text-sm sm:text-base font-extrabold text-white shadow-sm hover:bg-white hover:text-[#102a54] transition-all"
              >
                <Phone className="w-4 h-4" />
                610-534-1414
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
