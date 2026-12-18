"use client";

import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { useI18n } from "@/lib/i18n";
import {
  Award,
  ShieldCheck,
  HeartHandshake,
  Clock,
  Sparkles,
  Heart,
  Target,
  Eye,
  ArrowRight,
  Phone,
  Stethoscope,
  PersonStanding,
  Users,
} from "lucide-react";

const trustPillars = [
  {
    title: {
      en: "Over 18 Years of Care",
      es: "Más de 18 Años de Cuidado",
      fr: "Plus de 18 Ans de Soins",
      de: "Über 18 Jahre Pflege",
    },
    desc: {
      en: "Serving our community with dedicated healthcare professionals for over 18 years.",
      es: "Sirviendo a nuestra comunidad con profesionales dedicados de la salud por más de 18 años.",
      fr: "Au service de notre communauté avec des professionnels de santé dévoués depuis plus de 18 ans.",
      de: "Seit über 18 Jahren im Dienst unserer Gemeinschaft mit engagierten medizinischen Fachkräften.",
    },
    icon: Award,
    iconBg: "bg-red-50 dark:bg-red-950/50 text-[#c21825] dark:text-rose-400",
    bar: "from-[#b81422] to-rose-500",
  },
  {
    title: {
      en: "Certified Clinical Staff",
      es: "Personal Clínico Certificado",
      fr: "Personnel Clinique Certifié",
      de: "Zertifiziertes Klinikpersonal",
    },
    desc: {
      en: "All our nurses and therapists are certified, licensed, and background-checked.",
      es: "Todas nuestras enfermeras y terapeutas están certificados, con licencia y antecedentes verificados.",
      fr: "Toutes nos infirmières et thérapeutes sont certifiés, agréés et vérifiés.",
      de: "Alle unsere Pflegekräfte und Therapeuten sind zertifiziert, lizenziert und überprüft.",
    },
    icon: ShieldCheck,
    iconBg: "bg-blue-50 dark:bg-blue-950/50 text-[#184a99] dark:text-sky-400",
    bar: "from-[#184a99] to-blue-500",
  },
  {
    title: {
      en: "Customized Care Plans",
      es: "Planes Personalizados",
      fr: "Plans de Soins Personnalisés",
      de: "Individuelle Pflegepläne",
    },
    desc: {
      en: "Personalized medical and non-medical treatment plans tailored to you.",
      es: "Planes de tratamiento médicos y no médicos diseñados a su medida.",
      fr: "Plans de traitement médicaux et non médicaux adaptés à vos besoins.",
      de: "Individuelle medizinische und nicht-medizinische Behandlungspläne für Sie.",
    },
    icon: HeartHandshake,
    iconBg: "bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400",
    bar: "from-teal-600 to-cyan-500",
  },
  {
    title: {
      en: "24/7 Support Line",
      es: "Línea de Apoyo 24/7",
      fr: "Ligne d'Assistance 24/7",
      de: "24/7 Support-Hotline",
    },
    desc: {
      en: "Dedicated 24/7 after-hours telephone line available for urgent client care.",
      es: "Línea telefónica dedicada 24/7 fuera de horario para atención urgente.",
      fr: "Ligne téléphonique dédiée 24/7 hors horaires pour les soins urgents.",
      de: "Dedizierte 24/7-Notfallhotline außerhalb der Geschäftszeiten für dringende Pflege.",
    },
    icon: Clock,
    iconBg: "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400",
    bar: "from-amber-500 to-orange-500",
  },
  {
    title: {
      en: "Quality & Excellence",
      es: "Calidad y Excelencia",
      fr: "Qualité & Excellence",
      de: "Qualität & Exzellenz",
    },
    desc: {
      en: "Committed to delivering evidence-based clinical care and outstanding support.",
      es: "Comprometidos con brindar atención clínica basada en evidencia y apoyo excepcional.",
      fr: "Engagés à fournir des soins cliniques fondés sur des preuves et un soutien exceptionnel.",
      de: "Verpflichtet zu evidenzbasierter klinischer Pflege und herausragender Unterstützung.",
    },
    icon: Sparkles,
    iconBg: "bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-400",
    bar: "from-violet-600 to-indigo-500",
  },
  {
    title: {
      en: "Compassionate Support",
      es: "Apoyo Compasivo",
      fr: "Soutien Compatissant",
      de: "Einfühlsame Begleitung",
    },
    desc: {
      en: "Caring for patients like family, prioritizing comfort and dignity at home.",
      es: "Cuidamos a los pacientes como familia, priorizando la comodidad y dignidad en casa.",
      fr: "Prendre soin des patients comme de la famille, en privilégiant le confort et la dignité à domicile.",
      de: "Wir betreuen Patienten wie Familie, mit Fokus auf Komfort und Würde zu Hause.",
    },
    icon: Heart,
    iconBg: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400",
    bar: "from-emerald-600 to-teal-500",
  },
];

export default function AboutClient() {
  const { t } = useI18n();

  return (
    <div className="bg-background">
      <PageHeader
        title={t({
          en: "About Reliant Home Health",
          es: "Sobre Reliant Home Health",
          fr: "À Propos de Reliant Home Health",
          de: "Über Reliant Home Health",
        })}
        description={t({
          en: "Reliant Home Health Agency Inc. has been providing exceptional, patient-first clinical care across Pennsylvania for over 18 years.",
          es: "Reliant Home Health Agency Inc. ha brindado atención clínica excepcional centrada en el paciente en Pensilvania por más de 18 años.",
          fr: "Reliant Home Health Agency Inc. fournit des soins cliniques exceptionnels centrés sur le patient en Pennsylvanie depuis plus de 18 ans.",
          de: "Reliant Home Health Agency Inc. bietet seit über 18 Jahren außergewöhnliche, patientenorientierte klinische Pflege in Pennsylvania.",
        })}
        badge={t({
          en: "Over 18 Years of Excellence · Accredited PA Agency",
          es: "Más de 18 Años de Excelencia · Agencia Acreditada en PA",
          fr: "Plus de 18 Ans d'Excellence · Agence Agréée en PA",
          de: "Über 18 Jahre Exzellenz · Akkreditierte PA-Agentur",
        })}
        accent="brand"
        breadcrumbs={[
          { label: t({ en: "Home", es: "Inicio", fr: "Accueil", de: "Startseite" }), href: "/" },
          { label: t({ en: "About Us", es: "Nosotros", fr: "À Propos", de: "Über Uns" }) },
        ]}
      />

      {/* Mission, Vision & Team Photo */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            <FadeIn direction="right" className="space-y-6">
              <div className="rounded-2xl border border-border bg-card p-7 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-[#b81422] to-rose-500" />
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/50 text-[#c21825] dark:text-rose-400 flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-foreground">
                    {t({ en: "Our Mission", es: "Nuestra Misión", fr: "Notre Mission", de: "Unsere Mission" })}
                  </h2>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {t({
                    en: "Our mission is to provide the highest quality home health care services with compassion, respect, and clinical excellence. We believe that every patient deserves to receive care that is tailored to their unique needs and delivered in the comfort of their own home.",
                    es: "Nuestra misión es brindar servicios de atención médica en el hogar de la más alta calidad con compasión, respeto y excelencia clínica, adaptados a las necesidades únicas de cada paciente.",
                    fr: "Notre mission est de fournir des services de soins à domicile de la plus haute qualité avec compassion, respect et excellence clinique, adaptés aux besoins uniques de chaque patient.",
                    de: "Unsere Mission ist es, häusliche Gesundheitsversorgung höchster Qualität mit Mitgefühl, Respekt und klinischer Exzellenz zu bieten – individuell abgestimmt auf jeden Patienten.",
                  })}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-7 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-[#184a99] to-sky-500" />
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-[#184a99] dark:text-sky-400 flex items-center justify-center">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-foreground">
                    {t({ en: "Our Vision", es: "Nuestra Visión", fr: "Notre Vision", de: "Unsere Vision" })}
                  </h2>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {t({
                    en: "We strive to be the leading provider of home health care services in our community, recognized for our commitment to patient outcomes and our dedication to supporting families through difficult times.",
                    es: "Nos esforzamos por ser el proveedor líder de servicios de atención médica en el hogar en nuestra comunidad, reconocidos por nuestro compromiso con los resultados de los pacientes y el apoyo a las familias.",
                    fr: "Nous aspirons à être le principal fournisseur de soins à domicile dans notre communauté, reconnu pour notre engagement envers les résultats des patients et le soutien aux familles.",
                    de: "Wir streben danach, der führende Anbieter häuslicher Gesundheitsdienste in unserer Gemeinschaft zu sein, anerkannt für unseren Einsatz für Patientenergebnisse und Familien.",
                  })}
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-blue-50/90 via-card to-red-50/50 dark:from-blue-950/35 dark:via-card dark:to-rose-950/25 border border-primary/20 p-6 space-y-3.5 shadow-sm">
                <h3 className="font-extrabold text-base text-foreground flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  {t({
                    en: "Agency Certification & Licensing",
                    es: "Certificación y Licencias de la Agencia",
                    fr: "Certifications et Agréments de l'Agence",
                    de: "Zertifizierung & Lizenzierung",
                  })}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-xs border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {t({ en: "Medicaid Certified", es: "Certificado Medicaid", fr: "Agréé Medicaid", de: "Medicaid-zertifiziert" })}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-500/15 text-[#184a99] dark:text-sky-300 font-bold text-xs border border-blue-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {t({ en: "Medicare Certified", es: "Certificado Medicare", fr: "Agréé Medicare", de: "Medicare-zertifiziert" })}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-500/15 text-[#b81422] dark:text-rose-300 font-bold text-xs border border-rose-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    {t({ en: "OLTL Authorized", es: "Autorizado OLTL", fr: "Autorisé OLTL", de: "OLTL-autorisiert" })}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground pt-1">
                  <p>
                    <strong className="text-foreground">
                      {t({ en: "Legal Name:", es: "Nombre Legal:", fr: "Raison Sociale :", de: "Rechtlicher Name:" })}
                    </strong>{" "}
                    Reliant Home Health Agency Inc.
                  </p>
                  <p>
                    <strong className="text-foreground">
                      {t({ en: "NPI Number:", es: "Número NPI:", fr: "Numéro NPI :", de: "NPI-Nummer:" })}
                    </strong>{" "}
                    1609011956
                  </p>
                  <p className="sm:col-span-2">
                    <strong className="text-foreground">
                      {t({ en: "Service Coverage:", es: "Cobertura:", fr: "Zone Desservie :", de: "Versorgungsgebiet:" })}
                    </strong>{" "}
                    {t({
                      en: "Authorized to service 49 Counties in Pennsylvania",
                      es: "Autorizado para atender 49 Condados en Pensilvania",
                      fr: "Autorisé à desservir 49 Comtés en Pennsylvanie",
                      de: "Zugelassen für 49 Countys in Pennsylvania",
                    })}
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="relative">
                <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-[#184a99]/25 to-[#c21825]/25 blur-2xl" />
                <div className="relative rounded-[2rem] overflow-hidden h-[440px] sm:h-[520px] shadow-2xl border-2 border-white/70 dark:border-slate-700/70">
                  <img
                    src="/images/about_team.png"
                    alt="Reliant Home Health Agency Inc Clinical Team"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091429]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 border border-white/50 dark:border-slate-700 shadow-lg flex items-center justify-between gap-4">
                    <div>
                      <p className="font-extrabold text-sm text-foreground">
                        {t({
                          en: "Reliant Clinical Leadership & Care Team",
                          es: "Equipo Clínico y Liderazgo de Reliant",
                          fr: "Direction Clinique & Équipe de Soins",
                          de: "Klinische Leitung & Pflegeteam",
                        })}
                      </p>
                      <p className="text-xs text-muted-foreground">1401 East MacDade Blvd, Folsom, PA 19033</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#c21825] text-white text-xs font-extrabold shrink-0">
                      {t({ en: "18+ Years", es: "18+ Años", fr: "18+ Ans", de: "18+ Jahre" })}
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Families Trust Reliant */}
      <section className="py-24 bg-secondary/45 dark:bg-secondary/20 border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
              {t({
                en: "Why Families Trust Reliant",
                es: "Por Qué las Familias Confían en Reliant",
                fr: "Pourquoi les Familles Font Confiance à Reliant",
                de: "Warum Familien Reliant Vertrauen",
              })}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t({
                en: "We are dedicated to maintaining the highest clinical standards and supporting our patients and families at every stage.",
                es: "Estamos dedicados a mantener los más altos estándares clínicos y apoyar a nuestros pacientes en cada etapa.",
                fr: "Nous sommes dédiés à maintenir les normes cliniques les plus élevées et à soutenir nos patients à chaque étape.",
                de: "Wir verpflichten uns zu höchsten klinischen Standards und unterstützen unsere Patienten und Familien in jeder Phase.",
              })}
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-6xl mx-auto">
            {trustPillars.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title.en}>
                  <div className="group relative overflow-hidden bg-card border border-border p-7 rounded-2xl shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all h-full">
                    <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${item.bar}`} />
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${item.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-extrabold text-lg text-foreground mb-2">
                      {t(item.title)}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(item.desc)}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <FadeIn delay={0.12} className="mt-14 text-center flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] text-white font-bold text-sm shadow-lg shadow-red-900/20 hover:-translate-y-0.5 transition-all"
            >
              {t({
                en: "Schedule a Care Consultation",
                es: "Programar Consulta de Cuidado",
                fr: "Planifier une Consultation",
                de: "Pflegeberatung Vereinbaren",
              })}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:6105341414"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-border bg-card hover:bg-secondary text-foreground font-bold text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              {t({
                en: "Call 610-534-1414",
                es: "Llamar 610-534-1414",
                fr: "Appeler 610-534-1414",
                de: "Anrufen 610-534-1414",
              })}
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Who You'll Meet */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <FadeIn className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-bold mb-4">
              <Users className="w-4 h-4" />
              {t({
                en: "Your Dedicated Care Team",
                es: "Su Equipo de Cuidado Dedicado",
                fr: "Votre Équipe de Soins Dédiée",
                de: "Ihr Engagiertes Pflegeteam",
              })}
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
              {t({
                en: "Who You'll Meet at Your Door",
                es: "A Quién Recibirá en Su Hogar",
                fr: "Qui Vous Accueillerez Chez Vous",
                de: "Wen Sie an Ihrer Tür Begrüßen",
              })}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              {t({
                en: "Every Reliant professional is background-checked, credential-verified, and committed to treating your loved one with genuine respect and clinical excellence.",
                es: "Cada profesional de Reliant cuenta con antecedentes verificados, credenciales validadas y compromiso con el respeto y la excelencia clínica.",
                fr: "Chaque professionnel Reliant est vérifié, certifié et engagé à traiter vos proches avec respect et excellence clinique.",
                de: "Jede Fachkraft von Reliant ist überprüft, zertifiziert und behandelt Ihre Angehörigen mit Respekt und klinischer Exzellenz.",
              })}
            </p>
          </FadeIn>

          <StaggerGrid className="grid md:grid-cols-3 gap-7">
            {[
              {
                role: {
                  en: "Registered Nurses & Care Coordinators",
                  es: "Enfermeras Registradas y Coordinadores",
                  fr: "Infirmières Diplômées & Coordinateurs",
                  de: "Examinierte Pflegekräfte & Koordinatoren",
                },
                badge: "RN · LPN · Clinical Lead",
                image: "/images/skilled_nursing.png",
                desc: {
                  en: "Licensed nurses who conduct in-home assessments, manage medications and wound care, and coordinate directly with your physicians.",
                  es: "Enfermeras con licencia que realizan evaluaciones en el hogar, manejan medicamentos y coordinan con sus médicos.",
                  fr: "Infirmières agréées effectuant des évaluations à domicile, gérant les médicaments et coordonnant avec vos médecins.",
                  de: "Zugelassene Pflegekräfte für häusliche Einschätzungen, Medikamenten- und Wundversorgung sowie Arztkoordination.",
                },
                accent: "from-[#b81422] to-rose-500",
                icon: Stethoscope,
              },
              {
                role: {
                  en: "Licensed Rehabilitation Therapists",
                  es: "Terapeutas de Rehabilitación",
                  fr: "Thérapeutes en Rééducation Agréés",
                  de: "Zugelassene Rehabilitationstherapeuten",
                },
                badge: "PT · OT · Speech (SLP)",
                image: "/images/physical_therapy.png",
                desc: {
                  en: "Specialists who bring personalized mobility, daily-living, and communication therapy right into your living room.",
                  es: "Especialistas que llevan terapia personalizada de movilidad, vida diaria y comunicación directo a su sala.",
                  fr: "Spécialistes offrant une thérapie personnalisée de mobilité, vie quotidienne et communication chez vous.",
                  de: "Spezialisten für Mobilitäts-, Alltags- und Sprachtherapie direkt in Ihrem Wohnzimmer.",
                },
                accent: "from-[#184a99] to-sky-500",
                icon: PersonStanding,
              },
              {
                role: {
                  en: "Certified Aides & Direct Care Workers",
                  es: "Asistentes Certificados y Cuidadores",
                  fr: "Aides-Soignants Certifiés",
                  de: "Zertifizierte Pflegehelfer & Betreuer",
                },
                badge: "HHA · CNA · DCW",
                image: "/images/personal_care.png",
                desc: {
                  en: "Compassionate, vetted caregivers supporting bathing, grooming, meals, companionship, and safe daily routines.",
                  es: "Cuidadores compasivos y verificados que apoyan con baño, aseo, comidas, compañía y rutinas diarias seguras.",
                  fr: "Aides-soignants bienveillants et vérifiés pour le bain, l'hygiène, les repas, la compagnie et le quotidien.",
                  de: "Einfühlsame, geprüfte Betreuer für Körperpflege, Mahlzeiten, Gesellschaft und sichere Alltagsroutinen.",
                },
                accent: "from-teal-600 to-emerald-500",
                icon: Heart,
              },
            ].map((member) => {
              const Icon = member.icon;
              return (
                <StaggerItem key={member.role.en}>
                  <div className="group rounded-3xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all h-full flex flex-col">
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.role.en}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${member.accent}`} />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 text-foreground text-xs font-extrabold shadow">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                        {member.badge}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-extrabold text-lg text-foreground mb-2">
                        {t(member.role)}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {t(member.desc)}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <ServiceAreaSection />
    </div>
  );
}

