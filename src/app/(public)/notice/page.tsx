"use client";

import { ShieldAlert, Phone, Mail, Building, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { cmsApi } from "@/lib/api";
import { FadeIn } from "@/components/MotionPrimitives";
import PrintLetterhead from "@/components/PrintLetterhead";

export default function NoticePage() {
  const { data: noticeData } = useQuery({
    queryKey: ["cms", "public", "notice-statement"],
    queryFn: () => cmsApi.getSection("public", "notice-statement"),
  });

  const title = noticeData?.content?.title || "Official Notice of Non-Affiliation";
  const defaultBody = `It has come to our attention that an entity operating under the name "Reliant at Home Care" has recently ceased operations. Due to the similarity in names and unauthorized use of branding elements resembling ours from over a decade ago, there has been significant confusion in the community.

We are deeply sympathetic to the former employees and clients of "Reliant at Home Care" who are currently seeking missing paychecks or disruption in services due to their closure. However, because we are an entirely different corporation, we cannot process payments, retrieve records, or assist with employment matters regarding that company.`;

  const body = noticeData?.content?.body || defaultBody;

  return (
    <div className="flex-1 bg-background pb-20 font-sans">
      <PrintLetterhead />
      {/* Branded Hero Header (Fixed missing /pattern.svg -> clean CSS dot grid) */}
      <section className="bg-gradient-to-br from-[#4a0812] via-[#9e1422] to-[#12336e] pt-20 pb-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <FadeIn>
            <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/25 shadow-lg">
              <ShieldAlert className="w-8 h-8 text-amber-200" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-5 tracking-tight leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-rose-50/90 font-medium max-w-2xl mx-auto">
              Clarification regarding Reliant Home Health Agency Inc. and the unaffiliated entity known as &ldquo;Reliant at Home Care&rdquo;.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 -mt-20 relative z-20">
        <FadeIn delay={0.08} className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-[#b81422] via-[#2563eb] to-[#0d9488]" />
            <div className="p-8 md:p-12 space-y-8 text-foreground/85 leading-relaxed">
              <div className="space-y-4">
                <p className="font-bold text-lg text-foreground">
                  To Our Community, Partners, and the General Public:
                </p>

                {body.split("\n").map((paragraph: string, idx: number) =>
                  paragraph.trim() ? <p key={idx}>{paragraph}</p> : <br key={idx} />,
                )}

                <div className="bg-destructive/10 border border-destructive/25 rounded-2xl p-6 my-8">
                  <h3 className="font-extrabold text-destructive text-xl mb-3 flex items-center gap-2">
                    <ShieldAlert className="w-6 h-6" /> Please Be Advised
                  </h3>
                  <p className="text-destructive font-medium leading-relaxed">
                    <strong>Reliant Home Health Agency Inc.</strong> is a separate, independent, and fully accredited clinical home health agency. We have absolutely <strong>zero affiliation</strong>, shared ownership, or business relationship with the non-medical home care company known as &ldquo;Reliant at Home Care&rdquo;.
                  </p>
                </div>
              </div>

              <div className="space-y-6 pt-6 border-t border-border">
                <h3 className="text-2xl font-extrabold text-foreground">How We Are Different</h3>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl p-6">
                    <h4 className="font-extrabold text-emerald-800 dark:text-emerald-300 mb-2 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5" /> Accredited Health Agency
                    </h4>
                    <p className="text-sm text-emerald-800/85 dark:text-emerald-200/85 leading-relaxed">
                      We are a fully accredited medical home health agency employing registered nurses and clinical staff, adhering to strict state regulations (55 Pa. Code).
                    </p>
                  </div>

                  <div className="bg-secondary/60 border border-border rounded-2xl p-6">
                    <h4 className="font-extrabold text-foreground mb-2 flex items-center gap-2">
                      <Building className="w-5 h-5 text-muted-foreground" /> The Closed Entity
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      &ldquo;Reliant at Home Care&rdquo; was an unaccredited, non-medical home care company that provided non-clinical services and did not employ medical nurses.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-border">
                <p>
                  We pride ourselves on our integrity, clinical excellence, and commitment to our staff and patients. We will continue to serve our community with the high standards of care we have always maintained.
                </p>
                <p>
                  If you are a former client of the closed agency seeking new, accredited home health services, we welcome you to contact our intake team to see how we can properly support your care needs.
                </p>
                <p className="font-semibold text-foreground pt-4">
                  Sincerely,
                  <br />
                  The Management Team
                  <br />
                  Reliant Home Health Agency Inc.
                </p>
              </div>
            </div>

            {/* Footer Contact Section (Fixed real agency phone: 610-534-1414) */}
            <div className="bg-secondary/40 p-8 md:px-12 border-t border-border">
              <h4 className="font-extrabold text-foreground mb-4">Contact Our Actual Agency</h4>
              <div className="flex flex-col sm:flex-row gap-6">
                <a
                  href="tel:6105341414"
                  className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center text-primary transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-sm">Call Our Office</span>
                    <span className="text-xs text-muted-foreground">610-534-1414</span>
                  </div>
                </a>
                <Link
                  href="/contact"
                  className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 group-hover:bg-accent group-hover:text-accent-foreground flex items-center justify-center text-accent transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-sm">Contact Form</span>
                    <span className="text-xs text-muted-foreground">1401 E MacDade Blvd, Folsom, PA</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
