"use client";

import Link from "next/link";
import {
  BookOpen,
  Video,
  Award,
  Users,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { useI18n } from "@/lib/i18n";

const features = [
  {
    title: {
      en: "Video Lessons",
      es: "Lecciones en Video",
      fr: "Leçons Vidéo",
      de: "Video-Lektionen",
    },
    description: {
      en: "High-quality clinical demonstration videos and interactive modules.",
      es: "Videos de demostración clínica de alta calidad y módulos interactivos.",
      fr: "Vidéos de démonstration clinique de haute qualité et modules interactifs.",
      de: "Hochwertige klinische Demonstrationsvideos und interaktive Module.",
    },
    icon: Video,
    iconStyle: "bg-red-50 dark:bg-red-950/50 text-[#c21825] dark:text-rose-400",
    bar: "from-[#b81422] to-rose-500",
  },
  {
    title: {
      en: "Continuing Education",
      es: "Educación Continua",
      fr: "Formation Continue",
      de: "Weiterbildung",
    },
    description: {
      en: "Earn CEUs to maintain your licenses and certifications.",
      es: "Obtenga créditos CEU para mantener sus licencias y certificaciones.",
      fr: "Obtenez des crédits CEU pour maintenir vos licences et certifications.",
      de: "Sammeln Sie CEU-Punkte zur Aufrechterhaltung Ihrer Lizenzen.",
    },
    icon: BookOpen,
    iconStyle: "bg-blue-50 dark:bg-blue-950/50 text-[#184a99] dark:text-sky-400",
    bar: "from-[#184a99] to-blue-500",
  },
  {
    title: {
      en: "Instant Certificates",
      es: "Certificados Instantáneos",
      fr: "Certificats Instantanés",
      de: "Sofort-Zertifikate",
    },
    description: {
      en: "Download verified PDF certificates immediately upon completion.",
      es: "Descargue certificados PDF verificados inmediatamente al completar.",
      fr: "Téléchargez des certificats PDF vérifiés immédiatement après achèvement.",
      de: "Laden Sie verifizierte PDF-Zertifikate sofort nach Abschluss herunter.",
    },
    icon: Award,
    iconStyle: "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400",
    bar: "from-amber-500 to-orange-500",
  },
  {
    title: {
      en: "Community Learning",
      es: "Aprendizaje Guiado",
      fr: "Apprentissage Guidé",
      de: "Begleitetes Lernen",
    },
    description: {
      en: "Connect with other healthcare professionals in guided training tracks.",
      es: "Conéctese con otros profesionales de la salud en rutas de formación.",
      fr: "Échangez avec d'autres professionnels de santé dans des parcours guidés.",
      de: "Vernetzen Sie sich mit anderen Fachkräften in geführten Schulungen.",
    },
    icon: Users,
    iconStyle: "bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400",
    bar: "from-teal-600 to-emerald-500",
  },
];

const steps = [
  {
    step: "01",
    title: {
      en: "Sign In to Your Unified Portal",
      es: "Inicie Sesión en Su Portal",
      fr: "Connectez-Vous à Votre Portail",
      de: "Im Portal Anmelden",
    },
    description: {
      en: "Log in with your applicant or staff account to access assigned compliance and clinical training modules.",
      es: "Ingrese con su cuenta de candidato o personal para acceder a sus módulos asignados.",
      fr: "Connectez-vous avec votre compte pour accéder aux modules de conformité et de formation clinique.",
      de: "Melden Sie sich mit Ihrem Konto an, um auf zugewiesene Schulungsmodule zuzugreifen.",
    },
    color: "from-[#184a99] to-blue-500",
  },
  {
    step: "02",
    title: {
      en: "Complete Self-Paced Modules",
      es: "Complete los Módulos a Su Ritmo",
      fr: "Complétez à Votre Rythme",
      de: "Module im Eigenen Tempo",
    },
    description: {
      en: "Watch HD clinical lessons, review regulatory materials, and take interactive competency assessments at your own pace.",
      es: "Vea lecciones clínicas en HD, revise materiales regulatorios y realice evaluaciones interactivas.",
      fr: "Regardez les cours cliniques en HD, consultez les documents réglementaires et passez les évaluations.",
      de: "Sehen Sie klinische HD-Lektionen an und absolvieren Sie interaktive Kompetenztests.",
    },
    color: "from-[#b81422] to-rose-500",
  },
  {
    step: "03",
    title: {
      en: "Download Verified Certificates",
      es: "Descargue Certificados Verificados",
      fr: "Téléchargez Vos Certificats",
      de: "Zertifikate Herunterladen",
    },
    description: {
      en: "Instantly unlock official Reliant Home Health PDF certificates automatically linked to your compliance record.",
      es: "Obtenga certificados PDF oficiales de Reliant vinculados automáticamente a su expediente.",
      fr: "Débloquez instantanément les certificats PDF officiels Reliant liés à votre dossier.",
      de: "Erhalten Sie sofort offizielle Reliant-PDF-Zertifikate für Ihre Unterlagen.",
    },
    color: "from-teal-600 to-emerald-500",
  },
];

export default function TrainingClient() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Cinematic Hero Banner */}
      <section className="relative overflow-hidden bg-brand-banner pt-20 pb-36 lg:pt-24 lg:pb-44 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity"
          style={{ backgroundImage: "url('/images/training_banner.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091836]/95 via-[#13336e]/85 to-[#700f1c]/80" />
        <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <FadeIn className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs sm:text-sm font-bold text-white mb-6">
              <GraduationCap className="w-4 h-4 text-amber-300" />
              {t({
                en: "Accredited Clinical Education Platform",
                es: "Plataforma Acreditada de Educación Clínica",
                fr: "Plateforme de Formation Clinique Agréée",
                de: "Akkreditierte Klinische Bildungsplattform",
              })}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-[1.1]">
              {t({
                en: "Reliant Home Health Agency Inc's Learning Center",
                es: "Centro de Aprendizaje de Reliant Home Health Agency Inc.",
                fr: "Centre d'Apprentissage Reliant Home Health Agency Inc.",
                de: "Lernzentrum von Reliant Home Health Agency Inc.",
              })}
            </h1>
            <p className="text-lg sm:text-xl text-blue-100/90 mb-10 leading-relaxed max-w-2xl">
              {t({
                en: "Empowering healthcare professionals with state-of-the-art training, continuing education, and verified certification programs.",
                es: "Empoderando a profesionales de la salud con capacitación de vanguardia, educación continua y programas de certificación.",
                fr: "Donner aux professionnels de santé les moyens d'agir grâce à des formations de pointe et des certifications vérifiées.",
                de: "Stärkung medizinischer Fachkräfte durch moderne Schulungen, Weiterbildung und zertifizierte Programme.",
              })}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/portal?tab=courses"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm sm:text-base font-extrabold text-[#102a54] shadow-xl hover:bg-blue-50 hover:-translate-y-0.5 transition-all"
              >
                {t({
                  en: "Access My Learning Portal",
                  es: "Acceder a Mi Portal Educativo",
                  fr: "Accéder à Mon Portail",
                  de: "Zum Lernportal",
                })}
                <ArrowRight className="w-4 h-4 text-[#c21825]" />
              </Link>
              <Link
                href="/login"
                className="inline-flex h-13 items-center justify-center rounded-full border-2 border-white/65 px-8 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-white hover:text-[#102a54] transition-all"
              >
                {t({ en: "Sign In", es: "Iniciar Sesión", fr: "Se Connecter", de: "Anmelden" })}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Overlapping Colour-Coded Feature Cards */}
      <section className="pb-20 bg-background">
        <div className="container mx-auto px-4">
          <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-24 relative z-20">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title.en}>
                  <div className="group relative overflow-hidden bg-card rounded-2xl p-7 shadow-xl border border-border hover:-translate-y-1.5 transition-all h-full">
                    <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${feature.bar}`} />
                    <div
                      className={`w-13 h-13 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${feature.iconStyle}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-extrabold text-lg text-foreground mb-2">
                      {t(feature.title)}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {t(feature.description)}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* How Reliant Learning Works */}
      <section className="py-20 bg-secondary/45 dark:bg-secondary/20 border-y border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeIn className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {t({
                en: "Seamless Training Experience",
                es: "Experiencia de Capacitación Fluida",
                fr: "Formation Fluide et Moderne",
                de: "Nahtlose Schulungserfahrung",
              })}
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3 tracking-tight">
              {t({
                en: "How Our Learning Center Works",
                es: "Cómo Funciona Nuestro Centro de Aprendizaje",
                fr: "Comment Fonctionne Notre Centre",
                de: "So Funktioniert Unser Lernzentrum",
              })}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              {t({
                en: "Designed for busy nurses, therapists, and caregivers — learn on any device and keep your credentials compliant effortlessly.",
                es: "Diseñado para enfermeras, terapeutas y cuidadores ocupados — aprenda desde cualquier dispositivo y mantenga sus credenciales al día.",
                fr: "Conçu pour les infirmières, thérapeutes et aidants — apprenez sur tout appareil et restez conforme.",
                de: "Entwickelt für Pflegekräfte und Therapeuten — lernen Sie auf jedem Gerät und bleiben Sie konform.",
              })}
            </p>
          </FadeIn>

          <StaggerGrid className="grid md:grid-cols-3 gap-7">
            {steps.map((item) => (
              <StaggerItem key={item.step}>
                <div className="bg-card border border-border rounded-2xl p-7 shadow-xs hover:shadow-lg transition-all h-full">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} text-white font-extrabold text-base mb-5 shadow-md`}
                  >
                    {item.step}
                  </div>
                  <h3 className="font-extrabold text-lg text-foreground mb-2">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(item.description)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeIn
            delay={0.12}
            className="mt-12 rounded-3xl bg-card border border-border p-7 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-foreground">
                  {t({
                    en: "New to Reliant Home Health?",
                    es: "¿Nuevo en Reliant Home Health?",
                    fr: "Nouveau chez Reliant Home Health ?",
                    de: "Neu bei Reliant Home Health?",
                  })}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {t({
                    en: "Apply for an open nursing or caregiver position to automatically receive your Learning Center credentials.",
                    es: "Postúlese a una vacante de enfermería o cuidado para recibir automáticamente sus credenciales del Centro de Aprendizaje.",
                    fr: "Postulez à un poste d'infirmière ou d'aidant pour recevoir automatiquement vos accès au Centre.",
                    de: "Bewerben Sie sich auf eine offene Stelle, um automatisch Ihre Lernzentrum-Zugangsdaten zu erhalten.",
                  })}
                </p>
              </div>
            </div>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] text-white font-bold text-sm shrink-0 shadow-md hover:-translate-y-0.5 transition-all"
            >
              {t({
                en: "Browse Open Careers",
                es: "Ver Vacantes Abiertas",
                fr: "Voir les Postes Ouverts",
                de: "Offene Stellen Ansehen",
              })}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

