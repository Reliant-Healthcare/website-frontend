"use client";

import { useState, useMemo } from "react";
import { MapPin, Search, CheckCircle2, PhoneCall, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "./MotionPrimitives";
import PaRegionsMap from "./PaRegionsMap";
import { useI18n, localizeRegionName } from "@/lib/i18n";

export interface CountyInfo {
  name: string;
  region: string;
}

export const PA_SERVICED_COUNTIES: CountyInfo[] = [
  // Southeastern PA
  { name: "Bucks", region: "Southeastern PA" },
  { name: "Chester", region: "Southeastern PA" },
  { name: "Delaware", region: "Southeastern PA" },
  { name: "Montgomery", region: "Southeastern PA" },

  // Northeastern PA
  { name: "Carbon", region: "Northeastern PA" },
  { name: "Lackawanna", region: "Northeastern PA" },
  { name: "Lehigh", region: "Northeastern PA" },
  { name: "Luzerne", region: "Northeastern PA" },
  { name: "Monroe", region: "Northeastern PA" },
  { name: "Northampton", region: "Northeastern PA" },
  { name: "Pike", region: "Northeastern PA" },
  { name: "Schuylkill", region: "Northeastern PA" },
  { name: "Susquehanna", region: "Northeastern PA" },
  { name: "Wayne", region: "Northeastern PA" },
  { name: "Wyoming", region: "Northeastern PA" },

  // South Central PA
  { name: "Bedford", region: "South Central PA" },
  { name: "Berks", region: "South Central PA" },
  { name: "Cumberland", region: "South Central PA" },
  { name: "Franklin", region: "South Central PA" },
  { name: "Huntingdon", region: "South Central PA" },
  { name: "Juniata", region: "South Central PA" },
  { name: "Lancaster", region: "South Central PA" },
  { name: "Lebanon", region: "South Central PA" },
  { name: "Mifflin", region: "South Central PA" },
  { name: "Perry", region: "South Central PA" },
  { name: "Snyder", region: "South Central PA" },
  { name: "Somerset", region: "South Central PA" },
  { name: "York", region: "South Central PA" },

  // Central & North Central PA
  { name: "Blair", region: "Central PA" },
  { name: "Bradford", region: "Central PA" },
  { name: "Cambria", region: "Central PA" },
  { name: "Centre", region: "Central PA" },
  { name: "Clinton", region: "Central PA" },
  { name: "Columbia", region: "Central PA" },
  { name: "Lycoming", region: "Central PA" },
  { name: "Montour", region: "Central PA" },
  { name: "Sullivan", region: "Central PA" },
  { name: "Tioga", region: "Central PA" },
  { name: "Union", region: "Central PA" },

  // Western PA
  { name: "Allegheny", region: "Western PA" },
  { name: "Armstrong", region: "Western PA" },
  { name: "Beaver", region: "Western PA" },
  { name: "Fayette", region: "Western PA" },
  { name: "Greene", region: "Western PA" },
  { name: "Indiana", region: "Western PA" },
  { name: "Lawrence", region: "Western PA" },
  { name: "Warren", region: "Western PA" },
  { name: "Washington", region: "Western PA" },
  { name: "Westmoreland", region: "Western PA" },
];

const REGION_STYLES: Record<string, { dot: string; icon: string; hover: string }> = {
  "Southeastern PA": {
    dot: "bg-rose-500",
    icon: "text-rose-600 dark:text-rose-400",
    hover: "hover:border-rose-400/60 dark:hover:border-rose-500/50",
  },
  "Northeastern PA": {
    dot: "bg-blue-500",
    icon: "text-blue-600 dark:text-blue-400",
    hover: "hover:border-blue-400/60 dark:hover:border-blue-500/50",
  },
  "South Central PA": {
    dot: "bg-teal-500",
    icon: "text-teal-600 dark:text-teal-400",
    hover: "hover:border-teal-400/60 dark:hover:border-teal-500/50",
  },
  "Central PA": {
    dot: "bg-amber-500",
    icon: "text-amber-600 dark:text-amber-400",
    hover: "hover:border-amber-400/60 dark:hover:border-amber-500/50",
  },
  "Western PA": {
    dot: "bg-indigo-500",
    icon: "text-indigo-600 dark:text-indigo-400",
    hover: "hover:border-indigo-400/60 dark:hover:border-indigo-500/50",
  },
};

export default function ServiceAreaSection({ title, subtitle }: { title?: string; subtitle?: string }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const { lang, t } = useI18n();

  const regions = ["All", "Southeastern PA", "Northeastern PA", "South Central PA", "Central PA", "Western PA"];

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of PA_SERVICED_COUNTIES) {
      counts[c.region] = (counts[c.region] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredCounties = useMemo(() => {
    return PA_SERVICED_COUNTIES.filter((c) => {
      const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase().trim());
      const matchesRegion = selectedRegion === "All" || c.region === selectedRegion;
      return matchesSearch && matchesRegion;
    });
  }, [searchQuery, selectedRegion]);

  // Exact or single county match for instant confirmation callout
  const confirmedCounty = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const exact = PA_SERVICED_COUNTIES.find((c) => c.name.toLowerCase() === q);
    if (exact) return exact;
    if (filteredCounties.length === 1) return filteredCounties[0];
    return null;
  }, [searchQuery, filteredCounties]);

  return (
    <section className="py-24 bg-background relative overflow-hidden border-t border-border" id="service-areas">
      <div className="pointer-events-none absolute inset-0 bg-dot-pattern-subtle opacity-60" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-teal-500/10 border border-primary/20 text-primary font-semibold text-sm mb-4">
            <MapPin className="w-4 h-4 text-accent" />
            <span>
              {t({
                en: "OLTL Authorized Statewide Coverage",
                es: "Cobertura Estatal Autorizada por OLTL",
                fr: "Couverture Autorisée par l'OLTL",
                de: "OLTL-zugelassene Landesweite Versorgung",
              })}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4 tracking-tight">
            {title || (
              <>
                {t({
                  en: "Counties We Serve Across",
                  es: "Condados Que Atendemos en",
                  fr: "Comtés Desservis en",
                  de: "Versorgte Countys in",
                })}{" "}
                <span className="font-editorial text-gradient-brand">
                  {t({ en: "Pennsylvania", es: "Pensilvania", fr: "Pennsylvanie", de: "Pennsylvania" })}
                </span>
              </>
            )}
          </h2>
          <p className="text-muted-foreground text-lg">
            {subtitle ||
              t({
                en: "Reliant Home Health Agency is authorized to provide compassionate, high-quality home care services across 49 Pennsylvania counties.",
                es: "Reliant Home Health Agency está autorizada para brindar servicios compasivos y de alta calidad en 49 condados de Pensilvania.",
                fr: "Reliant Home Health Agency est autorisée à fournir des soins à domicile de haute qualité dans 49 comtés de Pennsylvanie.",
                de: "Reliant Home Health Agency ist zugelassen, hochwertige häusliche Pflege in 49 Countys von Pennsylvania anzubieten.",
              })}
          </p>
        </FadeIn>

        {/* Interactive Map + Instant County Checker Split */}
        <div className="grid lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto mb-10">
          {/* Left: Interactive Pennsylvania SVG Map */}
          <FadeIn direction="right" className="lg:col-span-6">
            <PaRegionsMap
              selectedRegion={selectedRegion}
              onSelectRegion={setSelectedRegion}
              regionCounts={regionCounts}
            />
          </FadeIn>

          {/* Right: Search, Instant Match Confirmation, & Region Pills */}
          <FadeIn direction="left" delay={0.08} className="lg:col-span-6 space-y-5">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-lg space-y-5">
              <div>
                <h3 className="text-xl font-extrabold text-foreground mb-1">
                  {t({
                    en: "Check Coverage in Your County",
                    es: "Verifique Cobertura en Su Condado",
                    fr: "Vérifiez la Couverture dans Votre Comté",
                    de: "Versorgung in Ihrem County prüfen",
                  })}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t({
                    en: "Search any Pennsylvania county or select a region on the map.",
                    es: "Busque cualquier condado de Pensilvania o seleccione una región en el mapa.",
                    fr: "Recherchez un comté ou sélectionnez une région sur la carte.",
                    de: "Suchen Sie ein County oder wählen Sie eine Region auf der Karte.",
                  })}
                </p>
              </div>

              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={t({
                    en: "Type your county (e.g. Delaware, Allegheny, Lancaster...)",
                    es: "Escriba su condado (ej. Delaware, Allegheny, Lancaster...)",
                    fr: "Tapez votre comté (ex. Delaware, Allegheny, Lancaster...)",
                    de: "County eingeben (z. B. Delaware, Allegheny, Lancaster...)",
                  })}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-20 py-3.5 rounded-2xl border border-input bg-background text-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    {t({ en: "Clear", es: "Limpiar", fr: "Effacer", de: "Löschen" })}
                  </button>
                )}
              </div>

              {/* Instant Coverage Confirmed Callout */}
              {confirmedCounty && (
                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-extrabold text-emerald-900 dark:text-emerald-200">
                        {t({
                          en: `Yes! We serve ${confirmedCounty.name} County`,
                          es: `¡Sí! Atendemos el Condado de ${confirmedCounty.name}`,
                          fr: `Oui ! Nous desservons le comté de ${confirmedCounty.name}`,
                          de: `Ja! Wir versorgen ${confirmedCounty.name} County`,
                        })}
                      </p>
                      <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80">
                        {t({ en: "OLTL Authorized", es: "Autorizado por OLTL", fr: "Autorisé OLTL", de: "OLTL-zugelassen" })} ·{" "}
                        {localizeRegionName(confirmedCounty.region, lang)}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/contact?county=${encodeURIComponent(confirmedCounty.name)}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition-colors"
                  >
                    {t({ en: "Request Care", es: "Solicitar Cuidado", fr: "Demander", de: "Anfragen" })}{" "}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              {/* Region Filter Tabs */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                  {t({ en: "Filter by Region", es: "Filtrar por Región", fr: "Filtrer par Région", de: "Nach Region filtern" })}
                </p>
                <div className="flex flex-wrap gap-2">
                  {regions.map((region) => {
                    const active = selectedRegion === region;
                    const style = REGION_STYLES[region];
                    return (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setSelectedRegion(region)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-[#184a99] to-[#2563eb] text-white shadow-md shadow-blue-900/20"
                            : "bg-secondary/70 border border-border text-foreground/80 hover:border-primary/40 hover:bg-secondary"
                        }`}
                      >
                        {style && <span className={`w-2 h-2 rounded-full ${active ? "bg-white" : style.dot}`} />}
                        <span>
                          {localizeRegionName(region, lang)}{" "}
                          <span className={active ? "text-blue-100" : "text-muted-foreground"}>
                            ({region === "All" ? PA_SERVICED_COUNTIES.length : regionCounts[region] || 0})
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable / Compact Matching County Pills */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {filteredCounties.length}{" "}
                    {t({ en: "Counties", es: "Condados", fr: "Comtés", de: "Countys" })}
                  </p>
                  <span className="text-[11px] text-muted-foreground">
                    {t({
                      en: "Click any county to request care",
                      es: "Clic en un condado para solicitar",
                      fr: "Cliquez sur un comté pour demander",
                      de: "County anklicken zur Anfrage",
                    })}
                  </span>
                </div>

                {filteredCounties.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-60 overflow-y-auto pr-1">
                    {filteredCounties.map((county) => {
                      const style = REGION_STYLES[county.region] || REGION_STYLES["Southeastern PA"];
                      return (
                        <Link
                          key={county.name}
                          href={`/contact?county=${encodeURIComponent(county.name)}`}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border border-border bg-background hover:bg-card hover:shadow-sm transition-all group ${style.hover}`}
                        >
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${style.icon}`} />
                          <span className="font-bold text-foreground text-xs truncate group-hover:text-primary transition-colors">
                            {county.name}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 border border-border rounded-2xl bg-muted/20">
                    <p className="text-foreground font-semibold text-sm mb-1">
                      No counties match &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Call our intake desk at{" "}
                      <a href="tel:6105341414" className="font-bold text-primary hover:underline">
                        610-534-1414
                      </a>{" "}
                      to verify coverage for your location.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Coverage Banner Call-to-Action */}
        <FadeIn delay={0.12} className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-brand-banner p-7 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none" />
            <div className="relative z-10 flex items-start gap-4 text-center sm:text-left">
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/15 border border-white/25 items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-emerald-300" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">
                  {t({
                    en: "Authorized by OLTL (Office of Long-Term Living)",
                    es: "Autorizado por OLTL (Oficina de Vida a Largo Plazo)",
                    fr: "Autorisé par l'OLTL (Office of Long-Term Living)",
                    de: "Zugelassen durch OLTL (Office of Long-Term Living)",
                  })}
                </h4>
                <p className="text-sm text-blue-100/90 mt-1">
                  {t({
                    en: "Providing Medicare & Medicaid Certified Home Health & Community-Based services across 49 Pennsylvania counties.",
                    es: "Brindando servicios de salud en el hogar certificados por Medicare y Medicaid en 49 condados de Pensilvania.",
                    fr: "Prestation de services de santé à domicile certifiés Medicare & Medicaid dans 49 comtés de Pennsylvanie.",
                    de: "Medicare- und Medicaid-zertifizierte häusliche Pflege in 49 Countys von Pennsylvania.",
                  })}
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#102a54] font-bold text-sm shrink-0 hover:bg-blue-50 transition-all shadow-lg hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4 text-[#c21825]" />
              {t({
                en: "Request Care in Your County",
                es: "Solicitar Cuidado en Su Condado",
                fr: "Demander des Soins",
                de: "Pflege Anfragen",
              })}
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
