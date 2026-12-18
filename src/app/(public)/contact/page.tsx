"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import { FadeIn } from "@/components/MotionPrimitives";
import { contactApi } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { CheckCircle2, Loader2, Phone, Mail, MapPin, Clock, ShieldCheck, Send, ArrowRight, Sparkles } from "lucide-react";

function ContactPageContent() {
  const searchParams = useSearchParams();
  const matchedCounty = searchParams.get("county") || "";
  const matchedSubject = searchParams.get("subject") || "";
  const { t } = useI18n();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website_hp: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!matchedCounty && !matchedSubject) return;
    setForm((prev) => ({
      ...prev,
      subject: matchedSubject || prev.subject || "Request Care Services",
      message:
        prev.message ||
        (matchedCounty
          ? `Hello Reliant team, I am inquiring about ${matchedSubject || "home health care"} services in ${matchedCounty} County, PA.`
          : ""),
    }));
  }, [matchedCounty, matchedSubject]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.message) {
      setErrorMsg("Please fill in all required fields.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      await contactApi.submit(form);
      setStatus("success");
      setForm({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "", website_hp: "" });
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-background">
      <PageHeader
        title={t({ en: "Contact Us", es: "Contáctenos", fr: "Contactez-Nous", de: "Kontakt" })}
        description={t({
          en: "We're here to help. Reach out to us with any questions about our home health care services or to schedule a free care consultation.",
          es: "Estamos aquí para ayudarle. Comuníquese con nosotros para cualquier pregunta sobre nuestros servicios o para programar una consulta gratuita.",
          fr: "Nous sommes là pour vous aider. Contactez-nous pour toute question sur nos soins à domicile ou pour planifier une consultation gratuite.",
          de: "Wir sind für Sie da. Kontaktieren Sie uns bei Fragen zu unseren häuslichen Pflegediensten oder für eine kostenlose Beratung.",
        })}
        badge={t({
          en: "Fast Intake · 24/7 Urgent Line",
          es: "Admisión Rápida · Línea Urgente 24/7",
          fr: "Admission Rapide · Ligne Urgente 24/7",
          de: "Schnelle Aufnahme · 24/7 Notfall-Hotline",
        })}
        accent="brand"
        breadcrumbs={[
          { label: t({ en: "Home", es: "Inicio", fr: "Accueil", de: "Startseite" }), href: "/" },
          { label: t({ en: "Contact", es: "Contacto", fr: "Contact", de: "Kontakt" }) },
        ]}
      />

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Contact Info */}
            <FadeIn direction="right" className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-3xl font-extrabold text-foreground mb-3 tracking-tight">
                  {t({ en: "Get in Touch", es: "Comuníquese con Nosotros", fr: "Prendre Contact", de: "Kontakt Aufnehmen" })}
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {t({
                    en: "Whether you need to learn more about our services, schedule a consultation, or have a question for our care team — we'd love to hear from you.",
                    es: "Ya sea que necesite más información sobre nuestros servicios, programar una consulta o hablar con nuestro equipo — nos encantará ayudarle.",
                    fr: "Que vous souhaitiez en savoir plus sur nos services, planifier une consultation ou poser une question à notre équipe — nous sommes à votre écoute.",
                    de: "Ob Sie mehr über unsere Leistungen erfahren, eine Beratung vereinbaren oder eine Frage stellen möchten — wir freuen uns auf Ihre Nachricht.",
                  })}
                </p>
              </div>

              {/* Notice of Non-Affiliation Card */}
              <div className="bg-destructive/5 dark:bg-destructive/10 border border-destructive/25 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-destructive/15 text-destructive flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-destructive text-base mb-1.5">Notice of Non-Affiliation</h3>
                    <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed mb-2.5">
                      <strong>Looking for Reliant at Home Care?</strong> Please be advised that Reliant Home Health Agency Inc. is a separate, accredited clinical agency and has <strong>no affiliation</strong> with the non-medical home care company that recently ceased operations.
                    </p>
                    <Link
                      href="/notice"
                      className="text-xs sm:text-sm font-bold text-destructive hover:underline inline-flex items-center gap-1"
                    >
                      Read Official Statement <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Colour-Accented Contact Cards */}
              <div className="space-y-4">
                <div className="flex gap-4 items-start p-4 rounded-2xl bg-card border border-border shadow-xs">
                  <div className="h-11 w-11 rounded-xl bg-red-50 dark:bg-red-950/50 flex items-center justify-center text-[#c21825] dark:text-rose-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Our Office</h3>
                    <p className="text-sm text-muted-foreground">
                      1401 East MacDade Boulevard
                      <br />
                      Folsom, PA 19033
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 rounded-2xl bg-card border border-border shadow-xs">
                  <div className="h-11 w-11 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-[#184a99] dark:text-sky-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Office Phone &amp; Fax</h3>
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Office:</strong>{" "}
                      <a href="tel:6105341414" className="text-primary hover:underline font-semibold">
                        610-534-1414
                      </a>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Fax:</strong> 610-534-1433
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 rounded-2xl bg-card border border-border shadow-xs">
                  <div className="h-11 w-11 rounded-xl bg-teal-50 dark:bg-teal-950/50 flex items-center justify-center text-teal-700 dark:text-teal-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Email</h3>
                    <a
                      href="mailto:Reliantagency1@gmail.com"
                      className="text-sm text-primary hover:underline font-semibold break-all"
                    >
                      Reliantagency1@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 rounded-2xl bg-card border border-border shadow-xs">
                  <div className="h-11 w-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-700 dark:text-amber-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-foreground">Hours of Operation</h3>
                    <p className="text-sm text-muted-foreground font-medium">Monday – Friday: 9:00 AM – 5:00 PM</p>
                    <div className="mt-2.5 p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs">
                      <span className="font-bold text-primary block text-sm mb-0.5">
                        24/7 After-Hours Line Available
                      </span>
                      <span className="text-muted-foreground">
                        Dedicated phone support is available after office hours (24/7) for urgent patient care.{" "}
                        <em>*Not active during regular office hours.</em>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 rounded-2xl bg-card border border-border shadow-xs">
                  <div className="h-11 w-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Agency Credentials</h3>
                    <div className="flex flex-wrap gap-2 my-1.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-xs border border-emerald-500/30">
                        Medicaid Certified
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-500/15 text-[#184a99] dark:text-sky-300 font-bold text-xs border border-blue-500/30">
                        Medicare Certified
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">NPI Number:</strong> 1609011956
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">OLTL Authorized Service Area:</strong> 49 Pennsylvania Counties
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Elevated Dark-Mode-Safe Contact Form */}
            <FadeIn direction="left" delay={0.1} className="lg:col-span-7">
              <div className="relative overflow-hidden bg-card p-8 sm:p-10 border border-border rounded-3xl shadow-xl">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#b81422] via-[#2563eb] to-[#0d9488]" />

                {status === "success" ? (
                  <div className="flex flex-col items-center justify-center text-center py-14 gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-foreground">Message Sent!</h3>
                    <p className="text-muted-foreground max-w-sm">
                      Thank you for reaching out. A member of our care coordination team will get back to you within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-4 px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2">
                      {t({
                        en: "Send us a Message",
                        es: "Envíenos un Mensaje",
                        fr: "Envoyez-Nous un Message",
                        de: "Nachricht Senden",
                      })}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">
                      {t({
                        en: "Fill out the form below and our team will respond promptly.",
                        es: "Complete el formulario y nuestro equipo responderá a la brevedad.",
                        fr: "Remplissez le formulaire ci-dessous et notre équipe vous répondra rapidement.",
                        de: "Füllen Sie das Formular aus und unser Team meldet sich umgehend bei Ihnen.",
                      })}
                    </p>
                    {(matchedCounty || matchedSubject) && (
                      <div className="mb-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/60 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-200">
                        <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>
                          Pre-filled for{" "}
                          {matchedCounty ? `${matchedCounty} County` : "Pennsylvania"}
                          {matchedSubject ? ` · ${matchedSubject}` : ""}
                        </span>
                      </div>
                    )}
                    <form className="space-y-5" onSubmit={handleSubmit}>
                      <input
                        type="text"
                        name="website_hp"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website_hp}
                        onChange={handleChange}
                        style={{ display: "none", position: "absolute", left: "-9999px", opacity: 0 }}
                        aria-hidden="true"
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-1.5">
                            {t({ en: "First Name", es: "Nombre", fr: "Prénom", de: "Vorname" })}{" "}
                            <span className="text-destructive">*</span>
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={form.firstName}
                            onChange={handleChange}
                            required
                            placeholder="Jane"
                            className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-1.5">
                            {t({ en: "Last Name", es: "Apellido", fr: "Nom", de: "Nachname" })}{" "}
                            <span className="text-destructive">*</span>
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={form.lastName}
                            onChange={handleChange}
                            required
                            placeholder="Doe"
                            className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-1.5">
                            {t({
                              en: "Email Address",
                              es: "Correo Electrónico",
                              fr: "Adresse E-mail",
                              de: "E-Mail-Adresse",
                            })}{" "}
                            <span className="text-destructive">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="jane@example.com"
                            className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-1.5">
                            {t({ en: "Phone Number", es: "Teléfono", fr: "Téléphone", de: "Telefonnummer" })}
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="(610) 000-0000"
                            className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-1.5">
                          {t({ en: "Subject", es: "Asunto", fr: "Objet", de: "Betreff" })}
                        </label>
                        <select
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                        >
                          <option value="">Select a topic...</option>
                          <option>General Inquiry</option>
                          <option>Request Care Services</option>
                          <option>Skilled Nursing</option>
                          <option>Physical Therapy</option>
                          <option>Occupational Therapy</option>
                          <option>Speech Therapy</option>
                          <option>Personal Care / Home Health Aide</option>
                          <option>Companion Care Services</option>
                          <option>Homemaking &amp; Household Assistance</option>
                          <option>Hospital Discharge &amp; Post-Surgical Care</option>
                          <option>Live-In &amp; 24-Hour Care</option>
                          <option>Respite Care</option>
                          <option>Medical Social Services</option>
                          <option>Career / Employment</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-1.5">
                          {t({ en: "Message", es: "Mensaje", fr: "Message", de: "Nachricht" })}{" "}
                          <span className="text-destructive">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          placeholder={t({
                            en: "Tell us how we can help...",
                            es: "Cuéntenos cómo podemos ayudarle...",
                            fr: "Dites-nous comment nous pouvons vous aider...",
                            de: "Teilen Sie uns mit, wie wir helfen können...",
                          })}
                          className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm resize-none"
                        />
                      </div>

                      {status === "error" && (
                        <div className="bg-destructive/10 border border-destructive/30 text-destructive text-sm px-4 py-3 rounded-xl font-medium">
                          {errorMsg}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full bg-gradient-to-r from-[#b81422] to-[#dc2626] hover:from-[#9d101c] hover:to-[#c21825] text-white py-3.5 rounded-full font-extrabold text-sm shadow-lg shadow-red-900/20 hover:-translate-y-0.5 transition-all disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />{" "}
                            {t({ en: "Sending...", es: "Enviando...", fr: "Envoi...", de: "Senden..." })}
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />{" "}
                            {t({ en: "Send Message", es: "Enviar Mensaje", fr: "Envoyer le Message", de: "Nachricht Senden" })}
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <ServiceAreaSection />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ContactPageContent />
    </Suspense>
  );
}
