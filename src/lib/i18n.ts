"use client";

import { useTheme, type LanguageMode } from "@/components/ThemeProvider";

export type LocalizedText = {
  en: string;
  es?: string;
  fr?: string;
  de?: string;
};

export function useI18n(): {
  lang: LanguageMode;
  isEs: boolean;
  t: (dict: LocalizedText) => string;
} {
  const { language, mounted } = useTheme();
  const lang: LanguageMode = mounted ? language : "en";
  const t = (dict: LocalizedText) => dict[lang] || dict.en;
  return { lang, isEs: lang === "es", t };
}

export const SERVICE_NAMES_I18N: Record<string, LocalizedText> = {
  "Skilled Nursing": {
    en: "Skilled Nursing",
    es: "Enfermería Especializada",
    fr: "Soins Infirmiers Spécialisés",
    de: "Fachkrankenpflege",
  },
  "Physical Therapy": {
    en: "Physical Therapy",
    es: "Terapia Física",
    fr: "Physiothérapie",
    de: "Physiotherapie",
  },
  "Occupational Therapy": {
    en: "Occupational Therapy",
    es: "Terapia Ocupacional",
    fr: "Ergothérapie",
    de: "Ergotherapie",
  },
  "Speech Therapy": {
    en: "Speech Therapy",
    es: "Terapia del Habla",
    fr: "Orthophonie",
    de: "Logopädie",
  },
  "Medical Social Services": {
    en: "Medical Social Services",
    es: "Servicios Sociales Médicos",
    fr: "Services Sociaux Médicaux",
    de: "Medizinische Sozialdienste",
  },
  "Home Health Aide / CNA / Direct Care Worker": {
    en: "Home Health Aide / CNA / Direct Care Worker",
    es: "Asistente de Salud en el Hogar / CNA / DCW",
    fr: "Aide-Soignant à Domicile / CNA / DCW",
    de: "Häusliche Pflegekraft / CNA / DCW",
  },
  "Personal Care Services": {
    en: "Personal Care Services",
    es: "Servicios de Cuidado Personal",
    fr: "Soins Personnels",
    de: "Körperpflege & Alltagshilfe",
  },
  "Personal Care (HHA / CNA / DCW)": {
    en: "Personal Care (HHA / CNA / DCW)",
    es: "Cuidado Personal (HHA / CNA / DCW)",
    fr: "Soins Personnels (HHA / CNA / DCW)",
    de: "Persönliche Pflege (HHA / CNA / DCW)",
  },
  "Personal Care (HHA / CNA)": {
    en: "Personal Care (HHA / CNA)",
    es: "Cuidado Personal (HHA / CNA)",
    fr: "Soins Personnels (HHA / CNA)",
    de: "Persönliche Pflege (HHA / CNA)",
  },
  "Companion Care Services": {
    en: "Companion Care Services",
    es: "Servicios de Compañía",
    fr: "Soins d'Accompagnement",
    de: "Begleit- & Betreuungsdienste",
  },
  "Companion Care": {
    en: "Companion Care",
    es: "Cuidado de Compañía",
    fr: "Accompagnement",
    de: "Begleitpflege",
  },
  "Homemaking & Household Assistance": {
    en: "Homemaking & Household Assistance",
    es: "Asistencia del Hogar",
    fr: "Aide Ménagère à Domicile",
    de: "Haushaltshilfe",
  },
  "Homemaking Assistance": {
    en: "Homemaking Assistance",
    es: "Asistencia del Hogar",
    fr: "Aide Ménagère",
    de: "Haushaltshilfe",
  },
  "Hospital Discharge & Post-Surgical Care": {
    en: "Hospital Discharge & Post-Surgical Care",
    es: "Alta Hospitalaria y Cuidado Postquirúrgico",
    fr: "Sortie d'Hôpital & Soins Post-Opératoires",
    de: "Krankenhausentlassung & Nachsorge",
  },
  "Hospital Discharge Care": {
    en: "Hospital Discharge Care",
    es: "Cuidado Post-Hospitalario",
    fr: "Soins Post-Hospitalisation",
    de: "Krankenhaus-Nachsorge",
  },
  "Post-Surgical & Discharge Care": {
    en: "Post-Surgical & Discharge Care",
    es: "Cuidado Postquirúrgico y Alta",
    fr: "Soins Post-Opératoires",
    de: "Postoperative Pflege",
  },
  "Live-In & 24-Hour Care": {
    en: "Live-In & 24-Hour Care",
    es: "Cuidado Interno y 24 Horas",
    fr: "Soins Continus 24h/24",
    de: "24-Stunden- & Live-In-Pflege",
  },
  "Respite Care": {
    en: "Respite Care",
    es: "Cuidado de Relevo (Respiro)",
    fr: "Soins de Répit",
    de: "Verhinderungspflege",
  },
  "Respite Care Services": {
    en: "Respite Care Services",
    es: "Servicios de Cuidado de Relevo",
    fr: "Services de Répit",
    de: "Verhinderungspflege",
  },
};

export const REGION_NAMES_I18N: Record<string, LocalizedText> = {
  All: { en: "All", es: "Todas", fr: "Toutes", de: "Alle" },
  "Southeastern PA": {
    en: "Southeastern PA",
    es: "Sureste de PA",
    fr: "Sud-Est PA",
    de: "Südost-PA",
  },
  "Northeastern PA": {
    en: "Northeastern PA",
    es: "Noreste de PA",
    fr: "Nord-Est PA",
    de: "Nordost-PA",
  },
  "South Central PA": {
    en: "South Central PA",
    es: "Centro-Sur de PA",
    fr: "Centre-Sud PA",
    de: "Südzentral-PA",
  },
  "Central PA": {
    en: "Central PA",
    es: "Centro de PA",
    fr: "Centre PA",
    de: "Zentral-PA",
  },
  "Western PA": {
    en: "Western PA",
    es: "Oeste de PA",
    fr: "Ouest PA",
    de: "West-PA",
  },
};

export function localizeServiceName(name: string, lang: LanguageMode): string {
  const entry = SERVICE_NAMES_I18N[name];
  if (!entry) return name;
  return entry[lang] || entry.en;
}

export function localizeRegionName(region: string, lang: LanguageMode): string {
  const entry = REGION_NAMES_I18N[region];
  if (!entry) return region;
  return entry[lang] || entry.en;
}
