"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, ShieldCheck, Sparkles } from "lucide-react";
import PageHeader from "./PageHeader";
import { FadeIn, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { SERVICE_THEMES, type ServiceThemeKey } from "@/lib/services-data";
import { useI18n, localizeServiceName } from "@/lib/i18n";

export interface ServiceDetailTemplateProps {
  title: string;
  headerDescription: string;
  categoryBadge: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  imageSrc: string;
  imageAlt: string;
  highlightsHeading: string;
  highlights: string[];
  conditionsHeading: string;
  conditionsSubtext: string;
  conditions: string[];
  ctaHeading?: string;
  ctaDescription: string;
  theme?: ServiceThemeKey;
  roleBreakdown?: {
    heading: string;
    subtitle: string;
    roles: { title: string; description: string; accent: "crimson" | "emerald" | "blue" }[];
  };
  relatedServices?: { title: string; href: string }[];
}

export default function ServiceDetailTemplate({
  title,
  headerDescription,
  categoryBadge,
  overviewHeading,
  overviewParagraphs,
  imageSrc,
  imageAlt,
  highlightsHeading,
  highlights,
  conditionsHeading,
  conditionsSubtext,
  conditions,
  ctaHeading = "Ready to Get Started?",
  ctaDescription,
  theme = "blue",
  roleBreakdown,
  relatedServices = [
    { title: "Skilled Nursing", href: "/services/skilled-nursing" },
    { title: "Physical Therapy", href: "/services/physical-therapy" },
    { title: "Personal Care & HHA", href: "/services/personal-care" },
  ],
}: ServiceDetailTemplateProps) {
  const styles = SERVICE_THEMES[theme];
  const { lang, t } = useI18n();
  const displayTitle = localizeServiceName(title, lang);

  return (
    <div className="bg-background">
      <PageHeader
        title={displayTitle}
        description={headerDescription}
        badge={categoryBadge}
        accent={styles.headerAccent}
        breadcrumbs={[
          { label: t({ en: "Home", es: "Inicio", fr: "Accueil", de: "Startseite" }), href: "/" },
          { label: t({ en: "Services", es: "Servicios", fr: "Services", de: "Dienste" }), href: "/services" },
          { label: displayTitle },
        ]}
      />

      {/* Overview Split Section */}
      <section className="py-20 lg:py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeIn direction="right">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider mb-5 ${styles.pillBg} ${styles.pillText} ${styles.pillBorder}`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {categoryBadge}
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6 tracking-tight leading-tight">
                {overviewHeading}
              </h2>
              <div className="space-y-5">
                {overviewParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] text-white font-bold text-sm shadow-md shadow-red-900/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  {t({
                    en: "Schedule Free Consultation",
                    es: "Programar Consulta Gratuita",
                    fr: "Planifier une Consultation",
                    de: "Kostenlose Beratung Buchen",
                  })}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:6105341414"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card hover:bg-secondary text-foreground font-bold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  610-534-1414
                </a>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="relative">
                <div className={`absolute -inset-3 rounded-[2rem] bg-gradient-to-tr ${styles.topBar} opacity-20 blur-2xl`} />
                <div className="relative rounded-3xl overflow-hidden h-80 sm:h-96 shadow-2xl border border-border">
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/40 dark:border-slate-700 shadow-lg">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${styles.iconBg} ${styles.iconText}`}>
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-foreground">
                          {t({
                            en: "Medicare & Medicaid Certified",
                            es: "Certificados Medicare y Medicaid",
                            fr: "Certifié Medicare & Medicaid",
                            de: "Medicare & Medicaid Zertifiziert",
                          })}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {t({
                            en: "Licensed PA Clinical Professionals",
                            es: "Profesionales Clínicos con Licencia en PA",
                            fr: "Professionnels Agréés en Pennsylvanie",
                            de: "Zugelassene Fachkräfte in Pennsylvania",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Optional Role Breakdown (e.g. HHA / CNA / DCW) */}
      {roleBreakdown && (
        <section className="py-20 bg-secondary/40 dark:bg-secondary/20 border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3 tracking-tight">
                {roleBreakdown.heading}
              </h2>
              <p className="text-muted-foreground text-lg">{roleBreakdown.subtitle}</p>
            </FadeIn>
            <StaggerGrid className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {roleBreakdown.roles.map((role) => {
                const roleStyles =
                  role.accent === "crimson"
                    ? "border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/25"
                    : role.accent === "emerald"
                      ? "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/25"
                      : "border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/25";
                const badgeStyles =
                  role.accent === "crimson"
                    ? "bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200"
                    : role.accent === "emerald"
                      ? "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200"
                      : "bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200";
                return (
                  <StaggerItem key={role.title}>
                    <div className={`rounded-2xl border p-7 h-full shadow-xs hover:shadow-md transition-all ${roleStyles}`}>
                      <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-extrabold mb-4 ${badgeStyles}`}>
                        {role.title}
                      </span>
                      <p className="text-sm text-foreground/85 leading-relaxed">{role.description}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* What We Provide */}
      <section className="py-20 bg-secondary/40 dark:bg-secondary/20 border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3 tracking-tight">
              {highlightsHeading}
            </h2>
            <p className="text-muted-foreground">
              {t({
                en: "Every care plan is coordinated with your physician and customized around your comfort, safety, and recovery goals.",
                es: "Cada plan de cuidado se coordina con su médico y se adapta a su comodidad, seguridad y metas de recuperación.",
                fr: "Chaque plan est coordonné avec votre médecin selon votre confort, sécurité et objectifs.",
                de: "Jeder Pflegeplan wird mit Ihrem Arzt abgestimmt und auf Ihre Sicherheit und Genesung zugeschnitten.",
              })}
            </p>
          </FadeIn>

          <StaggerGrid className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {highlights.map((item) => (
              <StaggerItem key={item}>
                <div
                  className={`flex items-start gap-4 bg-card border border-border p-5 rounded-2xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all h-full ${styles.cardHoverBorder}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${styles.iconBg}`}>
                    <CheckCircle2 className={`h-4 w-4 ${styles.checkColor}`} />
                  </div>
                  <span className="text-foreground/90 font-medium leading-relaxed">{item}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Conditions & Needs Supported */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
              {conditionsHeading}
            </h2>
            <p className="text-muted-foreground text-lg mb-10">{conditionsSubtext}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {conditions.map((c) => (
                <span
                  key={c}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border shadow-xs transition-transform hover:-translate-y-0.5 ${styles.pillBg} ${styles.pillText} ${styles.pillBorder}`}
                >
                  {c}
                </span>
              ))}
            </div>
          </FadeIn>

          {/* Related Services Strip */}
          {relatedServices.length > 0 && (
            <FadeIn delay={0.1} className="mt-16 pt-12 border-t border-border max-w-4xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground text-center mb-5">
                {t({
                  en: "Explore Related Care Programs",
                  es: "Explorar Programas Relacionados",
                  fr: "Programmes de Soins Associés",
                  de: "Verwandte Pflegeprogramme",
                })}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-card hover:border-primary/50 hover:text-primary text-sm font-semibold transition-all shadow-xs"
                  >
                    {localizeServiceName(rel.title, lang)}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Signature Brand CTA Banner */}
      <section className="py-20 bg-brand-banner text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              {ctaHeading}
            </h2>
            <p className="text-blue-100/90 text-lg mb-9 max-w-2xl mx-auto">{ctaDescription}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-white text-[#102a54] font-bold text-sm hover:bg-blue-50 shadow-xl transition-all hover:-translate-y-0.5"
              >
                {t({
                  en: "Request a Consultation",
                  es: "Solicitar Consulta",
                  fr: "Demander une Consultation",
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
            <div className="mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-blue-100/80 hover:text-white text-sm font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />{" "}
                {t({
                  en: "Back to All Services",
                  es: "Volver a Todos los Servicios",
                  fr: "Retour aux Services",
                  de: "Zurück zu allen Diensten",
                })}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
