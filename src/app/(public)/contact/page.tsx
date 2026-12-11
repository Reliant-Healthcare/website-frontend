"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import { contactApi } from "@/lib/api";
import { CheckCircle2, Loader2, Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";

export default function ContactPage() {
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
    <div>
      <PageHeader
        title="Contact Us"
        description="We're here to help. Reach out to us with any questions about our services or to schedule a consultation."
      />

      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Get in Touch</h2>
              <p className="text-foreground/60 text-lg mb-8 leading-relaxed">
                Whether you need to learn more about our services, schedule a consultation, or have a question for our care team — we'd love to hear from you.
              </p>
              
              <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 mb-10">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-destructive shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-destructive text-lg mb-2">Notice of Non-Affiliation</h3>
                    <p className="text-sm text-foreground/80 leading-relaxed mb-3">
                      <strong>Looking for Reliant at Home Care?</strong> Please be advised that Reliant Home Health Agency Inc. is a separate, accredited clinical agency and has <strong>no affiliation</strong> with the non-medical home care company that recently ceased operations.
                    </p>
                    <a href="/notice" className="text-sm font-bold text-destructive hover:underline flex items-center gap-1">
                      Read Official Statement &rarr;
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Our Office</h3>
                    <p className="text-foreground/60">1401 East MacDade Boulevard<br />Folsom, PA 19033</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Office Phone & Fax</h3>
                    <p className="text-foreground/60"><strong>Office:</strong> 610-534-1414</p>
                    <p className="text-foreground/60"><strong>Fax:</strong> 610-534-1433</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Email</h3>
                    <p className="text-foreground/60">
                      <a href="mailto:Reliantagency1@gmail.com" className="text-primary hover:underline font-medium">
                        Reliantagency1@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Hours of Operation</h3>
                    <p className="text-foreground/70 font-medium">Monday – Friday: 9:00 AM – 5:00 PM</p>
                    <div className="mt-2 p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs">
                      <span className="font-bold text-primary block text-sm mb-0.5">📞 24/7 After-Hours Line Available</span>
                      <span className="text-muted-foreground">
                        Dedicated phone support is available after office hours (24/7) for urgent patient care. <em>*Not active during regular office hours.</em>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Agency Credentials</h3>
                    <div className="flex flex-wrap gap-2 my-1.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
                        Medicaid Certified
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
                        Medicare Certified
                      </span>
                    </div>
                    <p className="text-foreground/60"><strong>NPI Number:</strong> 1609011956</p>
                    <p className="text-foreground/60"><strong>OLTL Authorized Service Area:</strong> 49 Pennsylvania Counties</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 border rounded-3xl shadow-sm">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Message Sent!</h3>
                  <p className="text-foreground/60 max-w-sm">
                    Thank you for reaching out. A member of our team will get back to you within one business day.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-sm font-medium text-primary hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>
                  <form className="space-y-5" onSubmit={handleSubmit}>
                    {/* Honeypot field for automated spam bots */}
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
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          First Name <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          required
                          placeholder="Jane"
                          className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          Last Name <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          required
                          placeholder="Doe"
                          className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Email Address <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="jane@example.com"
                        className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="(555) 000-0000"
                        className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm bg-white"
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
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Message <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us how we can help..."
                        className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm resize-none"
                      />
                    </div>

                    {status === "error" && (
                      <div className="bg-destructive/10 border border-destructive/30 text-destructive text-sm px-4 py-3 rounded-lg">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary/90 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <ServiceAreaSection />
    </div>
  );
}
