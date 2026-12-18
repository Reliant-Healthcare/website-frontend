"use client";

import { useQuery } from "@tanstack/react-query";
import { Quote, Star, Heart } from "lucide-react";
import { cmsApi } from "@/lib/api";
import { FadeIn, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { useI18n } from "@/lib/i18n";

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  county: string;
  accent?: "crimson" | "blue" | "teal";
}

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "After my mother's hip replacement, Reliant's nurse and physical therapist came right to her living room. Within six weeks she was walking confidently again — they treated her with genuine warmth and dignity every single visit.",
    author: "Margaret H.",
    role: "Patient's Daughter · Post-Surgical & PT Care",
    county: "Delaware County, PA",
    accent: "crimson",
  },
  {
    quote:
      "Coordinating home care felt overwhelming until I called Reliant's office in Folsom. They verified Medicaid eligibility, communicated directly with Dad's physician, and matched us with an aide who feels like family.",
    author: "David & Patricia R.",
    role: "Family Caregivers · Personal & Respite Care",
    county: "Montgomery County, PA",
    accent: "blue",
  },
  {
    quote:
      "As a Registered Nurse, working with Reliant has been the most supportive clinical experience of my career. Responsive care coordinators, competitive pay, and an agency that truly puts patient safety first.",
    author: "Lauren K., RN",
    role: "Skilled Nursing Clinician",
    county: "Chester County, PA",
    accent: "teal",
  },
];

const ACCENT_MAP = {
  crimson: {
    bar: "from-[#b81422] to-rose-500",
    quoteBg: "bg-red-50 dark:bg-red-950/50 text-[#c21825] dark:text-rose-400",
    pill: "bg-red-50 dark:bg-red-950/40 text-[#b81422] dark:text-rose-300 border-red-200 dark:border-red-900/60",
  },
  blue: {
    bar: "from-[#184a99] to-blue-500",
    quoteBg: "bg-blue-50 dark:bg-blue-950/50 text-[#184a99] dark:text-sky-400",
    pill: "bg-blue-50 dark:bg-blue-950/40 text-[#184a99] dark:text-sky-300 border-blue-200 dark:border-blue-900/60",
  },
  teal: {
    bar: "from-teal-600 to-emerald-500",
    quoteBg: "bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400",
    pill: "bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-900/60",
  },
};

export const DEFAULT_TESTIMONIALS_ES: TestimonialItem[] = [
  {
    quote:
      "Después del reemplazo de cadera de mi madre, la enfermera y el fisioterapeuta de Reliant fueron directamente a su sala. En seis semanas caminaba con confianza otra vez — la trataron con calidez y dignidad en cada visita.",
    author: "Margaret H.",
    role: "Hija de Paciente · Cuidado Postquirúrgico y Terapia Física",
    county: "Condado de Delaware, PA",
    accent: "crimson",
  },
  {
    quote:
      "Coordinar el cuidado en el hogar parecía abrumador hasta que llamé a Reliant en Folsom. Verificaron la elegibilidad de Medicaid, hablaron con el médico de papá y nos asignaron una asistente maravillosa.",
    author: "David & Patricia R.",
    role: "Cuidadores Familiares · Cuidado Personal y Relevo",
    county: "Condado de Montgomery, PA",
    accent: "blue",
  },
  {
    quote:
      "Como Enfermera Registrada, trabajar con Reliant ha sido la experiencia clínica más solidaria de mi carrera. Coordinadores atentos, excelente pago y una agencia que prioriza la seguridad del paciente.",
    author: "Lauren K., RN",
    role: "Enfermera Clínica Especializada",
    county: "Condado de Chester, PA",
    accent: "teal",
  },
];

export const DEFAULT_TESTIMONIALS_FR: TestimonialItem[] = [
  {
    quote:
      "Après la prothèse de hanche de ma mère, l'infirmière et le physiothérapeute de Reliant sont venus chez elle. En six semaines, elle marchait à nouveau avec confiance — ils l'ont traitée avec chaleur et dignité.",
    author: "Margaret H.",
    role: "Fille de Patiente · Soins Post-Opératoires",
    county: "Comté de Delaware, PA",
    accent: "crimson",
  },
  {
    quote:
      "Organiser des soins à domicile semblait difficile jusqu'à ce que j'appelle Reliant à Folsom. Ils ont vérifié l'éligibilité Medicaid et nous ont trouvé une aide-soignante merveilleuse.",
    author: "David & Patricia R.",
    role: "Aidants Familiaux · Soins Personnels",
    county: "Comté de Montgomery, PA",
    accent: "blue",
  },
  {
    quote:
      "En tant qu'infirmière diplômée, travailler avec Reliant est l'expérience clinique la plus positive de ma carrière. Une équipe réactive qui place la sécurité des patients au premier plan.",
    author: "Lauren K., RN",
    role: "Infirmière Clinicienne",
    county: "Comté de Chester, PA",
    accent: "teal",
  },
];

export const DEFAULT_TESTIMONIALS_DE: TestimonialItem[] = [
  {
    quote:
      "Nach der Hüftoperation meiner Mutter kamen die Pflegekraft und der Physiotherapeut von Reliant direkt ins Wohnzimmer. Nach sechs Wochen lief sie wieder sicher — mit viel Herz und Würde betreut.",
    author: "Margaret H.",
    role: "Tochter einer Patientin · Nachsorge & Reha",
    county: "Delaware County, PA",
    accent: "crimson",
  },
  {
    quote:
      "Die Organisation der häuslichen Pflege wirkte überwältigend, bis ich bei Reliant in Folsom anrief. Sie prüften Medicaid und fanden eine Pflegekraft, die sich wie Familie anfühlt.",
    author: "David & Patricia R.",
    role: "Pflegende Angehörige · Alltagshilfe",
    county: "Montgomery County, PA",
    accent: "blue",
  },
  {
    quote:
      "Als examinierte Pflegekraft ist die Arbeit bei Reliant die beste Erfahrung meiner Laufbahn. Hilfsbereite Koordinatoren, faire Bezahlung und echte Patientensicherheit.",
    author: "Lauren K., RN",
    role: "Pflegefachkraft",
    county: "Chester County, PA",
    accent: "teal",
  },
];

export default function TestimonialsSection() {
  const { lang, t } = useI18n();
  const { data } = useQuery({
    queryKey: ["cms", "public", "testimonials"],
    queryFn: () => cmsApi.getSection("public", "testimonials"),
  });

  const cmsItems: TestimonialItem[] =
    lang === "es"
      ? DEFAULT_TESTIMONIALS_ES
      : lang === "fr"
        ? DEFAULT_TESTIMONIALS_FR
        : lang === "de"
          ? DEFAULT_TESTIMONIALS_DE
          : Array.isArray(data?.content?.items) && data.content.items.length > 0
            ? data.content.items
            : DEFAULT_TESTIMONIALS;

  const isVisible = data?.content?.isActive ?? true;
  if (!isVisible) return null;

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[300px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-[#c21825] dark:text-rose-400 text-xs sm:text-sm font-bold mb-4">
            <Heart className="w-3.5 h-3.5 fill-current" />
            {t({
              en: "Trusted Across Pennsylvania",
              es: "Confianza en Toda Pensilvania",
              fr: "Confiance en Pennsylvanie",
              de: "Vertrauen in ganz Pennsylvania",
            })}
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4 tracking-tight">
            {t({
              en: "Stories from",
              es: "Historias de",
              fr: "Témoignages de",
              de: "Stimmen von",
            })}{" "}
            <span className="font-editorial text-gradient-brand">
              {t({
                en: "Families & Clinicians",
                es: "Familias y Profesionales",
                fr: "Familles & Soignants",
                de: "Familien & Fachkräften",
              })}
            </span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            {t({
              en: "Real warmth, clinical reliability, and peace of mind delivered right at home.",
              es: "Calidez humana, confiabilidad clínica y tranquilidad entregadas directamente en su hogar.",
              fr: "Chaleur humaine, fiabilité clinique et sérénité directement à votre domicile.",
              de: "Echte Herzlichkeit, klinische Zuverlässigkeit und Geborgenheit direkt zu Hause.",
            })}
          </p>
        </FadeIn>

        <StaggerGrid className="grid md:grid-cols-3 gap-7 max-w-6xl mx-auto">
          {cmsItems.map((item, idx) => {
            const accentKey = item.accent || (idx % 3 === 0 ? "crimson" : idx % 3 === 1 ? "blue" : "teal");
            const style = ACCENT_MAP[accentKey] || ACCENT_MAP.blue;

            return (
              <StaggerItem key={`${item.author}-${idx}`}>
                <div className="relative flex flex-col h-full rounded-3xl border border-border bg-card p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden">
                  <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${style.bar}`} />

                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.quoteBg}`}>
                      <Quote className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-foreground/85 text-sm sm:text-base leading-relaxed mb-6 flex-1">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <div className="pt-4 border-t border-border/80 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-extrabold text-foreground text-sm">{item.author}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.role}</p>
                    </div>
                    {item.county && (
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${style.pill}`}
                      >
                        {item.county}
                      </span>
                    )}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

