"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Phone, ArrowRight } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";
import { useI18n } from "@/lib/i18n";

const FAQ_ITEMS_EN = [
  {
    q: "Does Medicare or Pennsylvania Medicaid cover Reliant Home Health services?",
    a: "Yes. Reliant Home Health Agency Inc. is both Medicare Certified and Medicaid Certified, and is authorized by the Pennsylvania Office of Long-Term Living (OLTL) across 49 counties. We also accept Private Pay and many Long-Term Care insurance plans, and our intake team verifies your benefits free of charge before care begins.",
  },
  {
    q: "How quickly can home health care or caregiving begin?",
    a: "In many cases, our intake coordinators can verify eligibility and schedule an initial in-home nursing assessment within 24 to 48 hours of receiving your inquiry or physician referral. For urgent post-hospital discharges, please call us directly at 610-534-1414.",
  },
  {
    q: "What is the difference between Skilled Nursing and Home Health Aide / DCW care?",
    a: "Skilled Nursing is clinical medical care delivered by Registered Nurses (RNs) and LPNs — such as wound care, IV therapy, medication administration, and chronic disease monitoring. Home Health Aides (HHAs), CNAs, and Direct Care Workers (DCWs) assist with personal care, bathing, mobility, meals, companionship, and safe daily living at home.",
  },
  {
    q: "How are your nurses, therapists, and caregivers screened and trained?",
    a: "Every clinician and caregiver undergoes rigorous multi-step vetting including Pennsylvania state & federal background checks, PA Child Abuse Clearances (CY 113/999), license & reference verification, TB/physical screenings, and ongoing continuing education through our accredited Learning Center.",
  },
  {
    q: "What happens if an urgent care question comes up outside regular office hours?",
    a: "While our Folsom office operates Monday through Friday from 9:00 AM to 5:00 PM, Reliant maintains a dedicated 24/7 after-hours telephone support line exclusively for urgent patient care needs outside office hours.",
  },
  {
    q: "Can we customize the schedule or combine nursing, therapy, and personal care?",
    a: "Absolutely. Every care plan is built around your family's schedule and medical goals in coordination with your physician — whether you need a few hours of weekly therapy, post-surgical skilled nursing, respite relief, or continuous 24-hour live-in care.",
  },
];

const FAQ_ITEMS_ES = [
  {
    q: "¿Medicare o Medicaid de Pensilvania cubren los servicios de Reliant Home Health?",
    a: "Sí. Reliant Home Health Agency Inc. está certificada por Medicare y Medicaid, y autorizada por la Oficina de Vida a Largo Plazo de PA (OLTL) en 49 condados. También aceptamos pago privado y planes de seguro de cuidado a largo plazo, y verificamos sus beneficios sin costo.",
  },
  {
    q: "¿Qué tan rápido puede comenzar la atención médica en el hogar?",
    a: "En muchos casos, nuestros coordinadores verifican la elegibilidad y programan la evaluación inicial de enfermería en el hogar dentro de las 24 a 48 horas siguientes. Para altas hospitalarias urgentes, llámenos directamente al 610-534-1414.",
  },
  {
    q: "¿Cuál es la diferencia entre Enfermería Especializada y Asistente de Salud en el Hogar / DCW?",
    a: "La Enfermería Especializada es atención médica clínica brindada por enfermeras registradas (RN/LPN), como cuidado de heridas, terapia IV y manejo de medicamentos. Los Asistentes (HHA, CNA y DCW) ayudan con el baño, movilidad, comidas, compañía y actividades diarias seguras en casa.",
  },
  {
    q: "¿Cómo verifican y capacitan a sus enfermeras, terapeutas y cuidadores?",
    a: "Cada profesional pasa por una rigurosa verificación de antecedentes estatales y federales, autorizaciones de abuso infantil de PA (CY 113/999), validación de licencias, exámenes médicos/TB y educación continua en nuestro Centro de Aprendizaje.",
  },
  {
    q: "¿Qué pasa si surge una consulta urgente fuera del horario de oficina?",
    a: "Aunque nuestra oficina en Folsom atiende de lunes a viernes de 9:00 AM a 5:00 PM, Reliant mantiene una línea telefónica dedicada 24/7 exclusivamente para atención urgente de pacientes fuera del horario regular.",
  },
  {
    q: "¿Podemos personalizar el horario o combinar enfermería, terapia y cuidado personal?",
    a: "Por supuesto. Cada plan se diseña según el horario y las metas médicas de su familia en coordinación con su médico, ya sea terapia semanal, enfermería postquirúrgica, relevo familiar o cuidado continuo las 24 horas.",
  },
];

const FAQ_ITEMS_FR = [
  {
    q: "Medicare ou Medicaid de Pennsylvanie couvre-t-il les services de Reliant ?",
    a: "Oui. Reliant Home Health Agency Inc. est certifiée Medicare et Medicaid, et autorisée par l'OLTL dans 49 comtés. Nous acceptons aussi le paiement privé et les assurances dépendance, et vérifions vos droits gratuitement.",
  },
  {
    q: "En combien de temps les soins à domicile peuvent-ils commencer ?",
    a: "Dans la plupart des cas, nos coordinateurs vérifient l'éligibilité et planifient l'évaluation infirmière initiale à domicile sous 24 à 48 heures. Pour les sorties d'hôpital urgentes, appelez le 610-534-1414.",
  },
  {
    q: "Quelle est la différence entre soins infirmiers et aide à domicile (HHA / DCW) ?",
    a: "Les soins infirmiers spécialisés (RN/LPN) couvrent les actes médicaux comme les soins de plaies, perfusions et médicaments. Les aides-soignants (HHA, CNA, DCW) aident au bain, à la mobilité, aux repas et à la compagnie.",
  },
  {
    q: "Comment vos infirmières et aides-soignants sont-ils sélectionnés ?",
    a: "Chaque intervenant subit une vérification complète des antécédents pénaux, des habilitations de Pennsylvanie (CY 113/999), des licences, des dépistages médicaux et suit une formation continue.",
  },
  {
    q: "Que faire en cas de besoin urgent en dehors des heures de bureau ?",
    a: "Nos bureaux de Folsom sont ouverts du lundi au vendredi de 9h à 17h, et une ligne téléphonique dédiée 24h/24 et 7j/7 répond aux urgences des patients en dehors de ces horaires.",
  },
  {
    q: "Pouvons-nous personnaliser les horaires ou combiner plusieurs services ?",
    a: "Absolument. Chaque plan est conçu avec votre médecin selon vos besoins — rééducation hebdomadaire, soins post-opératoires, répit familial ou présence 24h/24.",
  },
];

const FAQ_ITEMS_DE = [
  {
    q: "Übernehmen Medicare oder Pennsylvania Medicaid die Kosten?",
    a: "Ja. Reliant Home Health Agency Inc. ist Medicare- und Medicaid-zertifiziert und in 49 Countys durch OLTL zugelassen. Wir prüfen Ihren Leistungsanspruch kostenlos vor Pflegebeginn.",
  },
  {
    q: "Wie schnell kann die häusliche Pflege beginnen?",
    a: "In vielen Fällen klären unsere Koordinatoren die Kostenübernahme und vereinbaren die Erstbegutachtung innerhalb von 24 bis 48 Stunden. Bei dringenden Klinikentlassungen rufen Sie bitte 610-534-1414 an.",
  },
  {
    q: "Was ist der Unterschied zwischen Fachkrankenpflege und Alltagshilfe (HHA / DCW)?",
    a: "Fachkrankenpflege durch examinierte Pflegekräfte (RN/LPN) umfasst Wundversorgung, Infusionen und Medikamentengabe. Pflegehelfer (HHA, CNA, DCW) unterstützen bei Körperpflege, Mobilität, Mahlzeiten und Gesellschaft.",
  },
  {
    q: "Wie werden Pflegekräfte und Therapeuten geprüft?",
    a: "Alle Mitarbeiter durchlaufen strenge Hintergrundprüfungen, Pennsylvania-Unbedenklichkeitsbescheinigungen (CY 113/999), Lizenzprüfungen, Gesundheitstests und laufende Fortbildungen.",
  },
  {
    q: "Was passiert bei dringenden Fragen außerhalb der Bürozeiten?",
    a: "Unser Büro in Folsom ist Mo–Fr von 9:00 bis 17:00 Uhr besetzt. Außerhalb dieser Zeiten steht eine eigene 24/7-Notfallhotline für Patienten zur Verfügung.",
  },
  {
    q: "Können Pflegezeiten flexibel angepasst oder kombiniert werden?",
    a: "Ja. Jeder Pflegeplan wird individuell mit Ihrem Arzt abgestimmt — ob wöchentliche Therapie, Nachsorge, Entlastungspflege oder 24-Stunden-Betreuung.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { lang, t } = useI18n();
  const items =
    lang === "es"
      ? FAQ_ITEMS_ES
      : lang === "fr"
        ? FAQ_ITEMS_FR
        : lang === "de"
          ? FAQ_ITEMS_DE
          : FAQ_ITEMS_EN;

  return (
    <section className="py-24 bg-secondary/45 dark:bg-secondary/20 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <FadeIn className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-bold mb-4">
            <HelpCircle className="w-4 h-4" />
            {t({
              en: "Common Family Questions",
              es: "Preguntas Frecuentes de las Familias",
              fr: "Questions Fréquentes des Familles",
              de: "Häufige Fragen von Familien",
            })}
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4 tracking-tight">
            {t({
              en: "Answers for",
              es: "Respuestas para Su",
              fr: "Réponses pour Votre",
              de: "Antworten für Ihre",
            })}{" "}
            <span className="font-editorial text-gradient-brand">
              {t({
                en: "Peace of Mind",
                es: "Tranquilidad",
                fr: "Sérénité",
                de: "Sicherheit",
              })}
            </span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            {t({
              en: "Everything families and referral partners ask before starting home health care with Reliant.",
              es: "Todo lo que las familias preguntan antes de comenzar la atención médica en el hogar con Reliant.",
              fr: "Tout ce que les familles demandent avant de commencer les soins à domicile avec Reliant.",
              de: "Alles, was Familien vor Beginn der häuslichen Pflege mit Reliant wissen möchten.",
            })}
          </p>
        </FadeIn>

        <div className="space-y-3.5">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border bg-card transition-all overflow-hidden ${
                  isOpen
                    ? "border-primary/45 shadow-md shadow-primary/5"
                    : "border-border hover:border-primary/30 shadow-xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-bold text-foreground text-base sm:text-lg leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      isOpen
                        ? "bg-primary text-primary-foreground rotate-180"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/60">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <FadeIn delay={0.1} className="mt-10 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <span className="text-sm text-muted-foreground">
            {t({
              en: "Still have a specific question?",
              es: "¿Aún tiene alguna pregunta?",
              fr: "Vous avez encore une question ?",
              de: "Haben Sie noch eine Frage?",
            })}
          </span>
          <div className="flex items-center gap-3">
            <a
              href="tel:6105341414"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              <Phone className="w-4 h-4" />{" "}
              {t({
                en: "Call 610-534-1414",
                es: "Llame al 610-534-1414",
                fr: "Appeler 610-534-1414",
                de: "Anrufen 610-534-1414",
              })}
            </a>
            <span className="text-border">•</span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline"
            >
              {t({
                en: "Ask Our Intake Team",
                es: "Preguntar a Nuestro Equipo",
                fr: "Contacter Notre Équipe",
                de: "Unser Team Fragen",
              })}{" "}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
