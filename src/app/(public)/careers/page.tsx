"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Loader2,
  AlertCircle,
  BadgeDollarSign,
  HeartPulse,
  Sparkles,
  Filter,
} from "lucide-react";
import { jobsApi } from "@/lib/api";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { useI18n } from "@/lib/i18n";

const DEPARTMENTS = ["All Departments", "Skilled Nursing", "Therapy", "Caregiving", "Social Services", "Administration"];
const JOB_TYPES = ["All Types", "Full-Time", "Part-Time", "PRN", "Contract"];

type Job = {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  description: string;
  createdAt: string;
};

const PERKS = [
  {
    title: {
      en: "Top Compensation",
      es: "Compensación Líder",
      fr: "Rémunération Compétitive",
      de: "Top-Vergütung",
    },
    desc: {
      en: "Highest paying agency for Nurses, HHAs, and DCWs in the area.",
      es: "La agencia mejor remunerada para enfermeras, HHAs y DCWs en la zona.",
      fr: "L'agence la mieux rémunérée de la région pour infirmières, HHA et DCW.",
      de: "Bestbezahlende Agentur für Pflegekräfte, HHAs und DCWs in der Region.",
    },
    icon: BadgeDollarSign,
    iconStyle: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400",
    bar: "from-emerald-500 to-teal-500",
  },
  {
    title: {
      en: "Health Insurance",
      es: "Seguro Médico",
      fr: "Assurance Santé",
      de: "Krankenversicherung",
    },
    desc: {
      en: "We offer comprehensive health insurance coverage for all eligible aides and nurses.",
      es: "Ofrecemos cobertura médica integral para todos los asistentes y enfermeras elegibles.",
      fr: "Nous offrons une couverture santé complète pour tous les aides et infirmières éligibles.",
      de: "Wir bieten umfassenden Krankenversicherungsschutz für alle berechtigten Mitarbeiter.",
    },
    icon: HeartPulse,
    iconStyle: "bg-red-50 dark:bg-red-950/50 text-[#c21825] dark:text-rose-400",
    bar: "from-[#b81422] to-rose-500",
  },
  {
    title: {
      en: "Overtime Pay",
      es: "Pago de Horas Extras",
      fr: "Heures Supplémentaires Payées",
      de: "Überstundenvergütung",
    },
    desc: {
      en: "We value your hard work and pay overtime for those who go above and beyond.",
      es: "Valoramos su esfuerzo y pagamos horas extras a quienes dan lo mejor de sí.",
      fr: "Nous valorisons votre travail et rémunérons les heures supplémentaires.",
      de: "Wir schätzen Ihren Einsatz und vergüten Überstunden zuverlässig.",
    },
    icon: Sparkles,
    iconStyle: "bg-blue-50 dark:bg-blue-950/50 text-[#184a99] dark:text-sky-400",
    bar: "from-[#184a99] to-indigo-500",
  },
];

function CareersPageContent() {
  const searchParams = useSearchParams();
  const initialDept = searchParams.get("department");
  const { t } = useI18n();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(
    initialDept && DEPARTMENTS.includes(initialDept) ? initialDept : "All Departments",
  );
  const [jobType, setJobType] = useState("All Types");
  const [locationFilter, setLocationFilter] = useState("All Locations");

  useEffect(() => {
    if (initialDept && DEPARTMENTS.includes(initialDept)) {
      setDepartment(initialDept);
    }
  }, [initialDept]);

  const fetchJobs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await jobsApi.getActive({
        search: search || undefined,
        department: department !== "All Departments" ? department : undefined,
        type: jobType !== "All Types" ? jobType : undefined,
      });
      setJobs(data);
    } catch {
      setError("Unable to load job listings. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, [search, department, jobType]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleSearch = () => setSearch(searchInput.trim());

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setDepartment("All Departments");
    setJobType("All Types");
    setLocationFilter("All Locations");
  };

  const hasFilters =
    search ||
    department !== "All Departments" ||
    jobType !== "All Types" ||
    locationFilter !== "All Locations";

  const filteredJobs = jobs.filter((job) => {
    if (locationFilter === "All Locations") return true;
    return job.location.toLowerCase() === locationFilter.toLowerCase();
  });

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Branded Hero Banner */}
      <section className="relative overflow-hidden bg-brand-banner text-white py-20 lg:py-24 border-b border-white/10">
        <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rose-500/20 blur-3xl animate-pulse-glow pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs sm:text-sm font-bold text-white mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {t({
                en: "Now Hiring Across Pennsylvania",
                es: "Contratando en Toda Pensilvania",
                fr: "Recrutement Actif en Pennsylvanie",
                de: "Jetzt in Ganz Pennsylvania Einstellen",
              })}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight">
              {t({
                en: "Join Our Healthcare Family",
                es: "Únase a Nuestra Familia de Salud",
                fr: "Rejoignez Notre Famille de Santé",
                de: "Werden Sie Teil Unseres Teams",
              })}
            </h1>
            <p className="text-lg sm:text-xl text-blue-100/90 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t({
                en: "Build a rewarding career making a genuine difference in people's lives. We're looking for compassionate nurses, therapists, and caregivers to join our growing team.",
                es: "Construya una carrera gratificante marcando una diferencia real en la vida de las personas. Buscamos enfermeras, terapeutas y cuidadores compasivos.",
                fr: "Construisez une carrière gratifiante en faisant une réelle différence. Nous recherchons des infirmières, thérapeutes et aidants bienveillants.",
                de: "Bauen Sie eine erfüllende Karriere auf. Wir suchen einfühlsame Pflegekräfte, Therapeuten und Betreuer für unser wachsendes Team.",
              })}
            </p>
            <div className="max-w-2xl mx-auto flex items-center bg-white dark:bg-slate-900 rounded-full border border-white/40 dark:border-slate-700 shadow-2xl p-2">
              <div className="flex-1 flex items-center px-4">
                <Search className="w-5 h-5 text-muted-foreground mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder={t({
                    en: "Search jobs by title, keyword, or location...",
                    es: "Buscar empleos por título o ubicación...",
                    fr: "Rechercher par poste, mot-clé ou lieu...",
                    de: "Stellen nach Titel oder Ort suchen...",
                  })}
                  className="w-full bg-transparent border-none focus:outline-none text-foreground placeholder:text-muted-foreground text-sm sm:text-base"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>
              <button
                type="button"
                onClick={handleSearch}
                className="bg-gradient-to-r from-[#b81422] to-[#dc2626] hover:from-[#9d101c] hover:to-[#c21825] text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                {t({ en: "Search", es: "Buscar", fr: "Rechercher", de: "Suchen" })}
              </button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-rose-500/80 via-sky-400/80 to-emerald-400/80" />
      </section>

      {/* Perks / Benefits */}
      <section className="py-20 bg-secondary/45 dark:bg-secondary/20 border-b border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3 tracking-tight">
              {t({
                en: "Why Join Our Team?",
                es: "¿Por Qué Unirse a Nuestro Equipo?",
                fr: "Pourquoi Rejoindre Notre Équipe ?",
                de: "Warum Unserem Team Beitreten?",
              })}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t({
                en: "We value our caregivers and offer industry-leading benefits to support you and your family.",
                es: "Valoramos a nuestros cuidadores y ofrecemos beneficios líderes en la industria.",
                fr: "Nous valorisons nos soignants et offrons des avantages de premier plan pour vous et votre famille.",
                de: "Wir schätzen unsere Pflegekräfte und bieten branchenführende Leistungen für Sie und Ihre Familie.",
              })}
            </p>
          </FadeIn>

          <StaggerGrid className="grid md:grid-cols-3 gap-6">
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <StaggerItem key={perk.title.en}>
                  <div className="group relative overflow-hidden bg-card p-7 rounded-2xl border border-border shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center text-center h-full">
                    <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${perk.bar}`} />
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${perk.iconStyle}`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-extrabold text-xl text-foreground mb-2">{t(perk.title)}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{t(perk.desc)}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Filters bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4 bg-card border border-border rounded-2xl p-5 shadow-xs">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                {t({
                  en: "Open Positions",
                  es: "Posiciones Abiertas",
                  fr: "Postes Ouverts",
                  de: "Offene Stellen",
                })}
              </h2>
              {!isLoading && (
                <p className="text-muted-foreground text-sm mt-1">
                  {filteredJobs.length}{" "}
                  {filteredJobs.length === 1
                    ? t({
                        en: "position available",
                        es: "posición disponible",
                        fr: "poste disponible",
                        de: "Stelle verfügbar",
                      })
                    : t({
                        en: "positions available",
                        es: "posiciones disponibles",
                        fr: "postes disponibles",
                        de: "Stellen verfügbar",
                      })}
                  {hasFilters && " · "}
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-accent font-semibold hover:underline cursor-pointer"
                    >
                      {t({
                        en: "Clear filters",
                        es: "Limpiar filtros",
                        fr: "Effacer les filtres",
                        de: "Filter zurücksetzen",
                      })}
                    </button>
                  )}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Filter className="w-4 h-4 text-muted-foreground hidden sm:block" />
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="border border-input rounded-xl px-3.5 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
              >
                {["All Locations", "Delaware County", "Philadelphia"].map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="border border-input rounded-xl px-3.5 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="border border-input rounded-xl px-3.5 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {JOB_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Active search tag */}
          {search && (
            <div className="mb-6 flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Showing results for:</span>
              <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-sm font-semibold px-3.5 py-1 rounded-full border border-primary/20">
                &ldquo;{search}&rdquo;
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSearchInput("");
                  }}
                  className="hover:text-primary/70 ml-1 cursor-pointer"
                >
                  ×
                </button>
              </span>
            </div>
          )}

          {/* States */}
          {isLoading && (
            <div className="space-y-4" aria-label="Loading open positions">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="border border-border rounded-2xl p-6 bg-card animate-pulse flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-3 flex-1">
                    <div className="h-6 w-64 rounded-lg bg-muted" />
                    <div className="flex gap-2.5">
                      <div className="h-6 w-28 rounded-full bg-muted" />
                      <div className="h-6 w-32 rounded-full bg-muted" />
                      <div className="h-6 w-20 rounded-full bg-muted" />
                    </div>
                    <div className="h-4 w-3/4 rounded-md bg-muted/70" />
                  </div>
                  <div className="h-11 w-32 rounded-full bg-muted shrink-0" />
                </div>
              ))}
            </div>
          )}

          {!isLoading && error && (
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-destructive bg-destructive/5 border border-destructive/20 rounded-2xl">
              <AlertCircle className="w-10 h-10" />
              <p className="font-semibold">{error}</p>
              <button
                type="button"
                onClick={fetchJobs}
                className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}

          {!isLoading && !error && filteredJobs.length === 0 && (
            <div className="text-center py-20 bg-card rounded-2xl border border-border">
              <Briefcase className="w-14 h-14 text-muted-foreground mx-auto mb-4 opacity-40" />
              <h3 className="text-xl font-bold mb-2">No positions found</h3>
              <p className="text-muted-foreground mb-6">
                {hasFilters
                  ? "No jobs match your current filters."
                  : "There are no open positions at this time. Check back soon!"}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-bold text-primary hover:underline cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}

          {!isLoading && !error && filteredJobs.length > 0 && (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="group border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:border-primary/50 hover:-translate-y-0.5 bg-card flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#184a99] to-[#c21825] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold mb-2.5 group-hover:text-primary transition-colors truncate">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-2.5 text-xs font-semibold mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-[#184a99] dark:text-sky-300 border border-blue-200 dark:border-blue-800/60">
                        <Briefcase className="w-3.5 h-3.5" /> {job.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 text-[#b81422] dark:text-rose-300 border border-rose-200 dark:border-rose-800/60">
                        <MapPin className="w-3.5 h-3.5" /> {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                        <Clock className="w-3.5 h-3.5" /> {job.type}
                      </span>
                    </div>
                    {job.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <Link
                      href={`/careers/apply?jobId=${job.id}&jobTitle=${encodeURIComponent(job.title)}`}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#b81422] to-[#dc2626] hover:from-[#9d101c] hover:to-[#c21825] text-white px-6 py-3 rounded-full text-sm font-bold shadow-md shadow-red-900/15 transition-all hover:-translate-y-0.5"
                    >
                      {t({ en: "Apply Now", es: "Postularse Ahora", fr: "Postuler", de: "Jetzt Bewerben" })}{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* General application CTA banner */}
          <FadeIn delay={0.1} className="mt-14">
            <div className="relative overflow-hidden rounded-3xl bg-brand-banner text-white p-8 sm:p-10 text-center shadow-xl">
              <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
              <div className="relative z-10">
                <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
                  {t({
                    en: "Don't see a perfect fit?",
                    es: "¿No encuentra el puesto ideal?",
                    fr: "Vous ne trouvez pas le poste idéal ?",
                    de: "Keine passende Stelle gefunden?",
                  })}
                </h3>
                <p className="text-blue-100/90 mb-7 max-w-xl mx-auto">
                  {t({
                    en: "Submit a general application and we'll keep you in mind for future opportunities across Pennsylvania.",
                    es: "Envíe una solicitud general y nuestro equipo de reclutamiento lo considerará para próximas vacantes en Pensilvania.",
                    fr: "Soumettez une candidature spontanée et notre équipe vous recontactera pour nos prochaines opportunités en Pennsylvanie.",
                    de: "Senden Sie eine Initiativbewerbung und wir berücksichtigen Sie für zukünftige Stellen in Pennsylvania.",
                  })}
                </p>
                <Link
                  href="/careers/apply"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[#102a54] px-8 text-sm font-extrabold shadow-lg hover:bg-blue-50 hover:-translate-y-0.5 transition-all"
                >
                  {t({
                    en: "Submit General Application",
                    es: "Enviar Solicitud General",
                    fr: "Candidature Spontanée",
                    de: "Initiativbewerbung Senden",
                  })}
                  <ArrowRight className="w-4 h-4 text-[#c21825]" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

export default function CareersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <CareersPageContent />
    </Suspense>
  );
}
