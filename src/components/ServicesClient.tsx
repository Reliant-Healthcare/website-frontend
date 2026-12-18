"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CareFinderQuiz from "@/components/CareFinderQuiz";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { SERVICE_THEMES, type ServiceThemeKey } from "@/lib/services-data";
import {
  HeartPulse,
  PersonStanding,
  Brain,
  UserCheck,
  MessageCircle,
  Heart,
  ArrowRight,
  Users,
  Home,
  Stethoscope,
  Clock,
  ShieldCheck,
  Phone,
} from "lucide-react";

import { useI18n, localizeServiceName } from "@/lib/i18n";

type ServiceCategory = "All Services" | "Clinical & Nursing" | "Therapy & Rehab" | "Personal & Home Support";

const CATEGORY_LABELS: Record<ServiceCategory, { en: string; es: string; fr: string; de: string }> = {
  "All Services": { en: "All Services", es: "Todos los Servicios", fr: "Tous les Services", de: "Alle Dienste" },
  "Clinical & Nursing": { en: "Clinical & Nursing", es: "Clínico y Enfermería", fr: "Clinique & Soins", de: "Klinische Pflege" },
  "Therapy & Rehab": { en: "Therapy & Rehab", es: "Terapia y Rehabilitación", fr: "Thérapie & Rééduc.", de: "Therapie & Reha" },
  "Personal & Home Support": { en: "Personal & Home Support", es: "Cuidado Personal y Hogar", fr: "Soins & Domicile", de: "Alltag & Haushalt" },
};

const services: {
  title: string;
  description: string;
  icon: typeof HeartPulse;
  link: string;
  category: Exclude<ServiceCategory, "All Services">;
  theme: ServiceThemeKey;
}[] = [
  {
    title: "Skilled Nursing",
    description:
      "Professional medical care from registered nurses — including wound care, medication management, and chronic disease monitoring — delivered right to your door.",
    icon: HeartPulse,
    link: "/services/skilled-nursing",
    category: "Clinical & Nursing",
    theme: "crimson",
  },
  {
    title: "Physical Therapy",
    description:
      "Personalized rehabilitation programs to restore mobility, strength, and balance after surgery, injury, or illness.",
    icon: PersonStanding,
    link: "/services/physical-therapy",
    category: "Therapy & Rehab",
    theme: "blue",
  },
  {
    title: "Occupational Therapy",
    description:
      "Helping patients regain independence in daily living activities like dressing, bathing, and meal preparation, safely and confidently.",
    icon: Brain,
    link: "/services/occupational-therapy",
    category: "Therapy & Rehab",
    theme: "violet",
  },
  {
    title: "Medical Social Services",
    description:
      "Licensed social workers providing counseling, community resource navigation, and emotional support to patients and their families.",
    icon: UserCheck,
    link: "/services/medical-social-services",
    category: "Clinical & Nursing",
    theme: "teal",
  },
  {
    title: "Speech Therapy",
    description:
      "Specialized therapy for communication disorders, voice impairments, and swallowing difficulties from licensed speech-language pathologists.",
    icon: MessageCircle,
    link: "/services/speech-therapy",
    category: "Therapy & Rehab",
    theme: "sky",
  },
  {
    title: "Home Health Aide / CNA / Direct Care Worker",
    description:
      "Compassionate personal care from certified Home Health Aides, CNAs, and Direct Care Workers — bathing, grooming, mobility support, and daily living assistance at home.",
    icon: Heart,
    link: "/services/personal-care",
    category: "Personal & Home Support",
    theme: "rose",
  },
  {
    title: "Companion Care Services",
    description:
      "Warm, dependable companionship, social engagement, errands, and everyday oversight to keep your loved one connected and safe at home.",
    icon: Users,
    link: "/services/companion-care",
    category: "Personal & Home Support",
    theme: "amber",
  },
  {
    title: "Homemaking & Household Assistance",
    description:
      "Practical help with light housekeeping, laundry, meal planning and preparation, and grocery errands to keep your home clean and comfortable.",
    icon: Home,
    link: "/services/homemaking",
    category: "Personal & Home Support",
    theme: "emerald",
  },
  {
    title: "Hospital Discharge & Post-Surgical Care",
    description:
      "Seamless hospital-to-home transition support, post-operative recovery assistance, mobility help, and coordination with nursing and therapy.",
    icon: Stethoscope,
    link: "/services/post-surgical-care",
    category: "Clinical & Nursing",
    theme: "indigo",
  },
  {
    title: "Live-In & 24-Hour Care",
    description:
      "Continuous, around-the-clock supervision and daily living support through 24-hour shift coverage or live-in caregivers.",
    icon: Clock,
    link: "/services/live-in-care",
    category: "Personal & Home Support",
    theme: "orange",
  },
  {
    title: "Respite Care",
    description:
      "Temporary, compassionate relief for primary family caregivers so you can rest and recharge knowing your loved one is in safe hands.",
    icon: ShieldCheck,
    link: "/services/respite-care",
    category: "Personal & Home Support",
    theme: "green",
  },
];

const CATEGORIES: ServiceCategory[] = [
  "All Services",
  "Clinical & Nursing",
  "Therapy & Rehab",
  "Personal & Home Support",
];

export default function ServicesClient() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("All Services");
  const { lang, t } = useI18n();

  const visibleServices =
    selectedCategory === "All Services"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-background">
      <PageHeader
        title={t({ en: "Our Services", es: "Nuestros Servicios", fr: "Nos Services", de: "Unsere Dienste" })}
        description={t({
          en: "We offer a comprehensive range of home health care services designed to help you recover, stay safe, and thrive in the comfort of your own home.",
          es: "Ofrecemos una gama integral de servicios de salud en el hogar diseñados para ayudarle a recuperarse y vivir con comodidad y seguridad.",
          fr: "Une gamme complète de soins à domicile conçus pour vous aider à récupérer et vivre en sécurité chez vous.",
          de: "Ein umfassendes Angebot an häuslicher Krankenpflege, damit Sie sicher und geborgen zu Hause genesen können.",
        })}
        badge={t({
          en: "11 Accredited Care Disciplines",
          es: "11 Programas Acreditados",
          fr: "11 Programmes Accrédités",
          de: "11 Akkreditierte Pflegeprogramme",
        })}
        accent="brand"
        breadcrumbs={[
          { label: t({ en: "Home", es: "Inicio", fr: "Accueil", de: "Startseite" }), href: "/" },
          { label: t({ en: "Services", es: "Servicios", fr: "Services", de: "Dienste" }) },
        ]}
      />

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <CareFinderQuiz />

          {/* Interactive Category Filter Pills */}
          <FadeIn className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All Services"
                  ? services.length
                  : services.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#184a99] to-[#2563eb] text-white shadow-md shadow-blue-900/20 scale-[1.02]"
                      : "bg-card border border-border text-foreground/80 hover:border-primary/40 hover:bg-secondary/70"
                  }`}
                >
                  {t(CATEGORY_LABELS[category])}{" "}
                  <span className={active ? "text-blue-100" : "text-muted-foreground"}>({count})</span>
                </button>
              );
            })}
          </FadeIn>

          <StaggerGrid key={selectedCategory} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleServices.map((service) => {
              const Icon = service.icon;
              const style = SERVICE_THEMES[service.theme];
              return (
                <StaggerItem key={service.title}>
                  <Link
                    href={service.link}
                    className={`group relative flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 ${style.cardHoverBorder}`}
                  >
                    <div
                      className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${style.topBar} opacity-75 group-hover:opacity-100 transition-opacity`}
                    />

                    <div className="flex items-start justify-between gap-3 mb-6">
                      <div
                        className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 ${style.iconBg} ${style.iconText} ${style.iconHover}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${style.pillBg} ${style.pillText} ${style.pillBorder}`}
                      >
                        {t(CATEGORY_LABELS[service.category])}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {localizeServiceName(service.title, lang)}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                      {service.description}
                    </p>
                    <div className={`inline-flex items-center text-sm font-bold ${style.iconText}`}>
                      {t({ en: "Learn more", es: "Más información", fr: "En savoir plus", de: "Mehr erfahren" })}
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Vibrant CTA Banner */}
      <section className="py-20 bg-brand-banner text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              {t({
                en: "Not Sure Which Service You Need?",
                es: "¿No Sabe Qué Servicio Necesita?",
                fr: "Vous Hésitez sur le Service Adapté ?",
                de: "Unsicher, Welcher Dienst Passt?",
              })}
            </h2>
            <p className="text-blue-100/90 text-lg mb-9 max-w-2xl mx-auto">
              {t({
                en: "Our care coordinators are happy to assess your situation and recommend the right combination of services for your recovery goals.",
                es: "Nuestros coordinadores de cuidado con gusto evaluarán su situación y recomendarán la mejor combinación de servicios.",
                fr: "Nos coordinateurs évaluent volontiers votre situation et recommandent les services adaptés.",
                de: "Unsere Koordinatoren beraten Sie gerne und empfehlen die passende Kombination für Ihre Genesung.",
              })}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-white text-[#102a54] font-bold text-sm hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-0.5"
              >
                {t({
                  en: "Contact Us for Guidance",
                  es: "Contáctenos para Orientación",
                  fr: "Contactez-Nous",
                  de: "Beratung Anfordern",
                })}{" "}
                <ArrowRight className="h-4 w-4 text-[#c21825]" />
              </Link>
              <a
                href="tel:6105341414"
                className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full border-2 border-white/60 text-white font-bold text-sm hover:bg-white hover:text-[#102a54] transition-all"
              >
                <Phone className="h-4 w-4" /> 610-534-1414
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

