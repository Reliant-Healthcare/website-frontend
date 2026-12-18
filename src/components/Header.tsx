"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  HeartPulse,
  PersonStanding,
  Brain,
  MessageCircle,
  UserCheck,
  Heart,
  Users,
  Home as HomeIcon,
  Stethoscope,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/lib/auth-store";
import ThemeToggle from "./ThemeToggle";
import TextScaleToggle from "./TextScaleToggle";
import LanguageToggle from "./LanguageToggle";
import ScrollProgressBar from "./ScrollProgressBar";
import { useTheme } from "./ThemeProvider";

import { useI18n, localizeServiceName } from "@/lib/i18n";

const MEGA_MENU_GROUPS = [
  {
    heading: { en: "Clinical & Nursing", es: "Atención Clínica y Enfermería", fr: "Soins Cliniques & Infirmiers", de: "Klinische Pflege" },
    dot: "bg-[#c21825]",
    items: [
      {
        name: "Skilled Nursing",
        desc: { en: "RN/LVN wound care, IV therapy & meds", es: "Cuidado de heridas, IV y medicamentos", fr: "Soins des plaies, perfusion & médicaments", de: "Wundversorgung, Infusionen & Medikamente" },
        href: "/services/skilled-nursing",
        icon: HeartPulse,
        color: "text-[#c21825] dark:text-rose-400 bg-red-50 dark:bg-red-950/60",
      },
      {
        name: "Post-Surgical & Discharge Care",
        desc: { en: "Safe hospital-to-home recovery", es: "Recuperación segura del hospital al hogar", fr: "Retour à domicile post-opératoire sûr", de: "Sichere Genesung nach Krankenhausaufenthalt" },
        href: "/services/post-surgical-care",
        icon: Stethoscope,
        color: "text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60",
      },
      {
        name: "Medical Social Services",
        desc: { en: "Counseling & community resources", es: "Consejería y recursos comunitarios", fr: "Soutien psychologique & ressources", de: "Beratung & soziale Unterstützung" },
        href: "/services/medical-social-services",
        icon: UserCheck,
        color: "text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60",
      },
    ],
  },
  {
    heading: { en: "Therapy & Rehab", es: "Terapia y Rehabilitación", fr: "Thérapie & Rééducation", de: "Therapie & Reha" },
    dot: "bg-[#184a99]",
    items: [
      {
        name: "Physical Therapy",
        desc: { en: "Strength, balance & mobility rehab", es: "Fuerza, equilibrio y rehabilitación física", fr: "Force, équilibre et mobilité", de: "Kraft, Gleichgewicht & Mobilität" },
        href: "/services/physical-therapy",
        icon: PersonStanding,
        color: "text-[#184a99] dark:text-sky-400 bg-blue-50 dark:bg-blue-950/60",
      },
      {
        name: "Occupational Therapy",
        desc: { en: "Daily independence & home safety", es: "Independencia diaria y seguridad en el hogar", fr: "Autonomie quotidienne & sécurité", de: "Alltagskompetenz & Wohnsicherheit" },
        href: "/services/occupational-therapy",
        icon: Brain,
        color: "text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/60",
      },
      {
        name: "Speech Therapy",
        desc: { en: "Voice, language & swallowing care", es: "Cuidado de voz, lenguaje y deglución", fr: "Voix, langage & déglutition", de: "Sprach-, Stimm- & Schlucktherapie" },
        href: "/services/speech-therapy",
        icon: MessageCircle,
        color: "text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60",
      },
    ],
  },
  {
    heading: { en: "Personal & Home Support", es: "Cuidado Personal y del Hogar", fr: "Soins Personnels & Domicile", de: "Körperpflege & Haushalt" },
    dot: "bg-emerald-500",
    items: [
      {
        name: "Personal Care (HHA / CNA / DCW)",
        desc: { en: "Bathing, grooming & daily living help", es: "Baño, aseo personal y apoyo diario", fr: "Toilette, habillage & aide quotidienne", de: "Körperpflege & Unterstützung im Alltag" },
        href: "/services/personal-care",
        icon: Heart,
        color: "text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60",
      },
      {
        name: "Companion Care",
        desc: { en: "Social connection, errands & safety", es: "Compañía, mandados y seguridad", fr: "Compagnie, courses & sécurité", de: "Gesellschaft, Besorgungen & Sicherheit" },
        href: "/services/companion-care",
        icon: Users,
        color: "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60",
      },
      {
        name: "Homemaking Assistance",
        desc: { en: "Meals, laundry & light housekeeping", es: "Comidas, lavandería y limpieza ligera", fr: "Repas, lessive & entretien léger", de: "Mahlzeiten, Wäsche & leichte Hausarbeit" },
        href: "/services/homemaking",
        icon: HomeIcon,
        color: "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60",
      },
      {
        name: "Live-In & 24-Hour Care",
        desc: { en: "Around-the-clock care & supervision", es: "Cuidado y supervisión las 24 horas", fr: "Surveillance & soins 24h/24", de: "Rund-um-die-Uhr-Betreuung" },
        href: "/services/live-in-care",
        icon: Clock,
        color: "text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/60",
      },
      {
        name: "Respite Care",
        desc: { en: "Trusted relief for family caregivers", es: "Apoyo temporal para cuidadores familiares", fr: "Relais fiable pour les aidants familiaux", de: "Entlastung für pflegende Angehörige" },
        href: "/services/respite-care",
        icon: ShieldCheck,
        color: "text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/60",
      },
    ],
  },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaMenuRef = useRef<HTMLDivElement | null>(null);
  const { user, isAuthenticated } = useAuthStore();
  const { lang, t } = useI18n();
  const pathname = usePathname();

  const navigation = [
    { name: t({ en: "Home", es: "Inicio", fr: "Accueil", de: "Startseite" }), href: "/" },
    { name: t({ en: "Services", es: "Servicios", fr: "Services", de: "Dienste" }), href: "/services", hasMegaMenu: true },
    { name: t({ en: "About", es: "Nosotros", fr: "À Propos", de: "Über Uns" }), href: "/about" },
    { name: t({ en: "Careers", es: "Empleos", fr: "Carrières", de: "Karriere" }), href: "/careers" },
    {
      name: isAuthenticated
        ? t({ en: "Learning", es: "Aprendizaje", fr: "Formation", de: "Lernen" })
        : t({ en: "Training", es: "Capacitación", fr: "Formation", de: "Schulung" }),
      href: isAuthenticated ? "/portal?tab=courses" : "/training",
    },
    { name: t({ en: "Contact", es: "Contacto", fr: "Contact", de: "Kontakt" }), href: "/contact" },
  ];

  const isAdmin = user && (user.role === "SUPER_ADMIN" || user.role === "RECRUITER");

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    const baseHref = href.split("?")[0];
    return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
  };

  // Close menus on route change or Escape key
  useEffect(() => {
    setIsServicesOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const openServices = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setIsServicesOpen(false), 160);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75 transition-colors">
      {/* Top Clinical Utility Bar */}
      <div className="bg-gradient-to-r from-[#0d2247] via-[#153a7a] to-[#0f2954] text-blue-50 text-xs py-2 px-4 hidden lg:block border-b border-white/10">
        <div className="container mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-300" />
              <strong>{t({ en: "Office Hours:", es: "Horario:", fr: "Horaires :", de: "Bürozeiten:" })}</strong>{" "}
              {t({ en: "Mon – Fri 9:00 AM – 5:00 PM", es: "Lun – Vie 9:00 AM – 5:00 PM", fr: "Lun – Ven 9h00 – 17h00", de: "Mo – Fr 9:00 – 17:00 Uhr" })}
            </span>
            <span className="inline-flex items-center gap-1.5 text-rose-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-400" />
              </span>
              <strong>{t({ en: "24/7 After-Hours Line", es: "Línea 24/7 Fuera de Horario", fr: "Ligne d'Urgence 24h/24", de: "24/7-Notfallhotline" })}</strong>{" "}
              {t({ en: "(Urgent client care)", es: "(Cuidado urgente)", fr: "(Soins urgents)", de: "(Dringende Pflege)" })}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:6105341414"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-sky-300" />
              <span>610-534-1414</span>
            </a>
            <a
              href="mailto:Reliantagency1@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-sky-300" />
              <span>Reliantagency1@gmail.com</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              NPI: 1609011956
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="container mx-auto px-3 sm:px-4 h-20 flex items-center justify-between gap-2 xl:gap-4 relative" ref={megaMenuRef}>
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="relative w-32 xl:w-40 2xl:w-44 h-10 xl:h-12 rounded-xl transition-all dark:bg-white/95 dark:px-2.5 dark:py-1 dark:shadow-md dark:ring-1 dark:ring-white/20">
            <Image
              src="/reliant-logo.png"
              alt="Reliant Home Health Agency, Inc."
              fill
              sizes="(max-width: 1279px) 128px, 176px"
              className="object-contain p-0.5 transition-transform duration-200 group-hover:scale-[1.02]"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
          {navigation.map((item) => {
            const active = isNavActive(item.href);

            if (item.hasMegaMenu) {
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleCloseServices}
                >
                  <button
                    type="button"
                    onClick={() => setIsServicesOpen((v) => !v)}
                    aria-expanded={isServicesOpen}
                    aria-haspopup="true"
                    className={`relative inline-flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 py-2 rounded-lg text-xs xl:text-[13px] 2xl:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active || isServicesOpen
                        ? "text-primary bg-primary/10 dark:bg-primary/15"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isServicesOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-primary to-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-2 xl:px-2.5 2xl:px-3 py-2 rounded-lg text-xs xl:text-[13px] 2xl:text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "text-primary bg-primary/10 dark:bg-primary/15"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                }`}
              >
                {item.name}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute bottom-0.5 left-2.5 right-2.5 h-0.5 rounded-full bg-gradient-to-r from-primary to-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 shrink-0">
          <LanguageToggle />
          <TextScaleToggle />
          <ThemeToggle />

          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="px-2 xl:px-2.5 py-2 rounded-lg text-xs xl:text-[13px] 2xl:text-sm font-semibold whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors"
                >
                  Admin
                </Link>
              )}
              <Link
                href="/portal"
                className="px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-[13px] 2xl:text-sm font-semibold whitespace-nowrap text-primary bg-primary/10 hover:bg-primary/15 transition-colors"
              >
                Portal
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="px-2 xl:px-2.5 py-2 rounded-lg text-xs xl:text-[13px] 2xl:text-sm font-semibold whitespace-nowrap text-foreground hover:text-primary hover:bg-secondary/70 transition-colors"
            >
              {t({ en: "Sign In", es: "Acceder", fr: "Connexion", de: "Anmelden" })}
            </Link>
          )}

          <Link
            href="/contact"
            className="inline-flex h-9 xl:h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] hover:from-[#9f101d] hover:to-[#c21825] px-3 xl:px-4 2xl:px-5 text-xs xl:text-[13px] 2xl:text-sm font-bold whitespace-nowrap text-white shadow-md shadow-red-900/20 hover:shadow-lg hover:shadow-red-900/30 transition-all hover:-translate-y-0.5 shrink-0"
          >
            {t({ en: "Request Care", es: "Solicitar Cuidado", fr: "Demander des Soins", de: "Pflege Anfragen" })}
            <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          <LanguageToggle />
          <TextScaleToggle />
          <ThemeToggle />
          <button
            type="button"
            className="p-2.5 rounded-xl border border-border bg-secondary/60 text-foreground hover:bg-secondary transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Glassmorphic 3-Column Services Mega-Menu */}
        <AnimatePresence>
          {isServicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openServices}
              onMouseLeave={scheduleCloseServices}
              className="hidden lg:block absolute top-[calc(100%+4px)] left-4 right-4 max-w-5xl mx-auto rounded-3xl border border-border bg-card/98 dark:bg-slate-900/98 backdrop-blur-2xl shadow-2xl shadow-blue-950/20 overflow-hidden z-50"
            >
              <div className="h-1 bg-gradient-to-r from-[#b81422] via-[#2563eb] to-[#0d9488]" />
              <div className="p-6 lg:p-7 grid grid-cols-3 gap-6">
                {MEGA_MENU_GROUPS.map((group, gIdx) => (
                  <div key={gIdx}>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-3.5 flex items-center gap-2 px-2">
                      <span className={`w-2 h-2 rounded-full ${group.dot}`} />
                      {t(group.heading)}
                    </p>
                    <div className="space-y-1">
                      {group.items.map((svc) => {
                        const Icon = svc.icon;
                        return (
                          <Link
                            key={svc.href}
                            href={svc.href}
                            onClick={() => setIsServicesOpen(false)}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-secondary/80 transition-colors group"
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${svc.color}`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                                {localizeServiceName(svc.name, lang)}
                              </p>
                              <p className="text-xs text-muted-foreground truncate mt-0.5">
                                {t(svc.desc)}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-secondary/50 dark:bg-secondary/30 px-7 py-3.5 border-t border-border flex items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">
                    {t({
                      en: "Not sure what care fits best?",
                      es: "¿No sabe qué cuidado elegir?",
                      fr: "Hésitez-vous sur le soin adapté ?",
                      de: "Unsicher, welche Pflege passt?",
                    })}
                  </strong>{" "}
                  {t({ en: "Call our nurses at ", es: "Llame a nuestras enfermeras al ", fr: "Appelez nos infirmières au ", de: "Rufen Sie unsere Pflegekräfte an unter " })}
                  <a href="tel:6105341414" className="font-bold text-primary hover:underline">
                    610-534-1414
                  </a>
                  .
                </p>
                <Link
                  href="/services"
                  onClick={() => setIsServicesOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary hover:text-accent transition-colors shrink-0"
                >
                  {t({ en: "View All 11 Services", es: "Ver los 11 Servicios", fr: "Voir les 11 Services", de: "Alle 11 Dienste" })} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <nav className="container mx-auto px-4 py-5 flex flex-col gap-2">
              {navigation.map((item) => {
                const active = isNavActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      active
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-foreground hover:bg-secondary"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <div className="my-2 border-t border-border" />

              <div className="flex items-center justify-between px-4 py-2 text-xs text-muted-foreground">
                <a href="tel:6105341414" className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  <Phone className="w-3.5 h-3.5" /> 610-534-1414
                </a>
                <span>24/7 Urgent Line</span>
              </div>

              {isAuthenticated ? (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-secondary font-semibold text-sm text-foreground"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <Link
                    href="/portal"
                    className={`inline-flex h-11 items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold text-sm ${
                      isAdmin ? "" : "col-span-2"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Candidate Portal
                  </Link>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-primary/30 bg-primary/5 text-primary font-semibold text-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In to Portal
                </Link>
              )}

              <Link
                href="/contact"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b81422] to-[#dc2626] px-4 text-sm font-bold text-white shadow-md mt-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Request Care Today
                <ArrowRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thin Brand Scroll Progress Hairline */}
      <ScrollProgressBar />
    </header>
  );
}
