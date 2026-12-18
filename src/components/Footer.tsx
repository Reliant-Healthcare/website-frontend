"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowUpRight, Heart } from "lucide-react";
import { useI18n, localizeServiceName } from "@/lib/i18n";

export default function Footer() {
  const { lang, t } = useI18n();

  const serviceLinks = [
    { name: "Skilled Nursing", href: "/services/skilled-nursing" },
    { name: "Physical Therapy", href: "/services/physical-therapy" },
    { name: "Occupational Therapy", href: "/services/occupational-therapy" },
    { name: "Speech Therapy", href: "/services/speech-therapy" },
    { name: "Medical Social Services", href: "/services/medical-social-services" },
    { name: "Personal Care Services", href: "/services/personal-care" },
    { name: "Companion Care Services", href: "/services/companion-care" },
    { name: "Homemaking & Household Assistance", href: "/services/homemaking" },
    { name: "Hospital Discharge & Post-Surgical Care", href: "/services/post-surgical-care" },
    { name: "Live-In & 24-Hour Care", href: "/services/live-in-care" },
    { name: "Respite Care", href: "/services/respite-care" },
  ];

  const companyLinks = [
    { name: t({ en: "About Us", es: "Nosotros", fr: "À Propos", de: "Über Uns" }), href: "/about" },
    { name: t({ en: "All Care Services", es: "Todos los Servicios", fr: "Tous les Services", de: "Alle Dienste" }), href: "/services" },
    { name: t({ en: "Careers & Open Roles", es: "Empleos y Vacantes", fr: "Carrières & Offres", de: "Karriere & Stellen" }), href: "/careers" },
    { name: t({ en: "Training Portal", es: "Portal Educativo", fr: "Portail de Formation", de: "Schulungsportal" }), href: "/training" },
    { name: t({ en: "Contact Us", es: "Contacto", fr: "Contact", de: "Kontakt" }), href: "/contact" },
    { name: t({ en: "Official Notice", es: "Aviso Oficial", fr: "Avis Officiel", de: "Offizieller Hinweis" }), href: "/notice" },
    { name: t({ en: "Portal Sign In", es: "Iniciar Sesión", fr: "Connexion Portail", de: "Portal-Anmeldung" }), href: "/login" },
  ];

  return (
    <footer className="relative bg-[#091429] text-slate-300 border-t border-slate-800 overflow-hidden">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#c21825] via-[#2563eb] to-[#0d9488]" />

      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-red-600/10 blur-3xl" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-5">
            <div className="inline-block bg-white/95 rounded-2xl px-4 py-2.5 shadow-lg ring-1 ring-white/20">
              <div className="relative w-40 h-11">
                <Image
                  src="/reliant-logo.png"
                  alt="Reliant Home Health Agency, Inc."
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-slate-300/90 leading-relaxed">
              {t({
                en: "Providing compassionate, professional home health care services tailored to your individual needs across Pennsylvania for over 18 years.",
                es: "Brindamos servicios profesionales y compasivos de atención médica en el hogar en Pensilvania por más de 18 años.",
                fr: "Des soins de santé à domicile professionnels et bienveillants adaptés à vos besoins en Pennsylvanie depuis plus de 18 ans.",
                de: "Einfühlsame, professionelle häusliche Krankenpflege in Pennsylvania – individuell auf Ihre Bedürfnisse abgestimmt seit über 18 Jahren.",
              })}
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t({ en: "Medicare Certified", es: "Certificado Medicare", fr: "Certifié Medicare", de: "Medicare-zertifiziert" })}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t({ en: "Medicaid Certified", es: "Certificado Medicaid", fr: "Certifié Medicaid", de: "Medicaid-zertifiziert" })}
              </span>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-bold text-white text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e11d2e]" />
              {t({ en: "Our Services", es: "Nuestros Servicios", fr: "Nos Services", de: "Unsere Dienste" })}
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-sky-400 transition-colors" />
                    {localizeServiceName(link.name, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-bold text-white text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
              {t({ en: "Company & Portals", es: "Empresa y Portales", fr: "Entreprise & Portails", de: "Unternehmen & Portale" })}
            </h3>
            <ul className="space-y-2.5 mb-8">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-rose-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-950/90 to-slate-900 border border-blue-500/25">
              <p className="text-xs font-bold text-sky-300 uppercase tracking-wider mb-1">
                {t({ en: "Service Area", es: "Área de Servicio", fr: "Zone de Service", de: "Versorgungsgebiet" })}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t({
                  en: "Authorized by OLTL to service 49 Counties in Pennsylvania including Delaware, Bucks, Montgomery, Chester, Allegheny, and Lancaster.",
                  es: "Autorizados por OLTL para atender 49 Condados en Pensilvania, incluyendo Delaware, Bucks, Montgomery, Chester, Allegheny y Lancaster.",
                  fr: "Autorisé par l'OLTL à desservir 49 comtés en Pennsylvanie, dont Delaware, Bucks, Montgomery, Chester, Allegheny et Lancaster.",
                  de: "Von OLTL zugelassen für 49 Countys in Pennsylvania, darunter Delaware, Bucks, Montgomery, Chester, Allegheny und Lancaster.",
                })}
              </p>
              <Link
                href="/#service-areas"
                className="text-xs text-sky-300 hover:text-white font-semibold inline-flex items-center gap-1 mt-2 transition-colors"
              >
                {t({ en: "View All 49 Counties", es: "Ver los 49 Condados", fr: "Voir les 49 Comtés", de: "Alle 49 Countys ansehen" })}{" "}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Contact & Licensing Column */}
          <div>
            <h3 className="font-bold text-white text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#14b8a6]" />
              {t({ en: "Contact Info & Licensing", es: "Contacto y Licencias", fr: "Contact & Agréments", de: "Kontakt & Zulassung" })}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>
                  1401 East MacDade Boulevard
                  <br />
                  Folsom, PA 19033
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <strong className="text-white">
                    {t({ en: "Office:", es: "Oficina:", fr: "Bureau :", de: "Büro:" })}
                  </strong>{" "}
                  <a href="tel:6105341414" className="hover:text-sky-300 transition-colors font-medium">
                    610-534-1414
                  </a>
                  <span className="block text-xs text-slate-400">Fax: 610-534-1433</span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a
                  href="mailto:Reliantagency1@gmail.com"
                  className="hover:text-teal-300 transition-colors break-all"
                >
                  Reliantagency1@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  <strong className="text-white">
                    {t({ en: "Office Hours:", es: "Horario:", fr: "Horaires :", de: "Bürozeiten:" })}
                  </strong>{" "}
                  9:00 AM – 5:00 PM
                </span>
              </li>
              <li className="text-xs text-slate-400 pt-1">
                <strong className="text-slate-200">
                  {t({ en: "NPI Number:", es: "Número NPI:", fr: "Numéro NPI :", de: "NPI-Nummer:" })}
                </strong>{" "}
                1609011956
              </li>
            </ul>

            <div className="mt-4 text-xs bg-gradient-to-r from-rose-500/15 to-red-600/10 p-3.5 rounded-xl border border-rose-400/30">
              <p className="text-rose-200 font-bold flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                {t({
                  en: "24/7 After-Hours Phone Line Available",
                  es: "Línea 24/7 Disponible Fuera de Horario",
                  fr: "Ligne d'Urgence 24h/24 Disponible",
                  de: "24/7-Notfallhotline verfügbar",
                })}
              </p>
              <p className="text-[11px] text-slate-300/90 mt-1">
                {t({
                  en: "Dedicated for urgent client care outside regular office hours.",
                  es: "Dedicada para atención urgente de pacientes fuera del horario regular.",
                  fr: "Dédiée aux urgences des patients en dehors des heures d'ouverture.",
                  de: "Für dringende Patientenversorgung außerhalb der regulären Bürozeiten.",
                })}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-400 text-center md:text-left">
            © {new Date().getFullYear()} Reliant Home Health Agency Inc.{" "}
            {t({
              en: "All rights reserved.",
              es: "Todos los derechos reservados.",
              fr: "Tous droits réservés.",
              de: "Alle Rechte vorbehalten.",
            })}{" "}
            | NPI: 1609011956
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
              {t({ en: "Privacy Policy", es: "Política de Privacidad", fr: "Confidentialité", de: "Datenschutz" })}
            </Link>
            <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
              {t({ en: "Terms of Service", es: "Términos de Servicio", fr: "Conditions", de: "Nutzungsbedingungen" })}
            </Link>
            <Link href="/notice" className="text-slate-400 hover:text-white transition-colors">
              {t({ en: "Non-Affiliation Notice", es: "Aviso de No Afiliación", fr: "Avis de Non-Affiliation", de: "Hinweis" })}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
