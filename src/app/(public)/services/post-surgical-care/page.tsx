import { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Hospital Discharge & Post-Surgical Care | Reliant Home Health",
  description: "Reliant Home Health provides coordinated hospital discharge and post-surgical care at home — supporting safe recovery, mobility, medication adherence, and readmission prevention.",
};

const highlights = [
  "Smooth hospital-to-home discharge transitions",
  "Post-operative recovery monitoring and support",
  "Assistance with bathing, dressing, and mobility",
  "Medication reminders and follow-up appointment tracking",
  "Coordination with skilled nursing and physical therapy",
  "Nutritious meal preparation and hydration support",
  "Fall prevention and safe home transfer assistance",
  "Reduced risk of avoidable hospital readmissions",
];

const idealFor = [
  "Patients discharged from hospital or rehab",
  "Post-surgical recovery (orthopedic, cardiac, general)",
  "Individuals needing short-term intensive home support",
  "Seniors recovering from acute illness or injury",
  "Families coordinating post-discharge care plans",
];

export default function PostSurgicalCarePage() {
  return (
    <div className="bg-background">
      <PageHeader
        title="Hospital Discharge & Post-Surgical Care"
        description="Seamless transition from hospital or rehabilitation facility back home, with dedicated post-operative support to help you heal safely."
      />

      {/* Overview + Image */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Safe, Supported Recovery After Discharge
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                The first days and weeks after a hospital stay or surgery are critical to a full recovery. Our hospital discharge and post-surgical care program ensures you or your loved one returns home to a well-prepared, supportive environment.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Working alongside our skilled nursing and therapy teams, our caregivers assist with daily living tasks, safe mobility, meal preparation, and discharge instructions — helping prevent complications and unnecessary readmissions.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden h-80 shadow-xl">
              <img
                src="/images/skilled_nursing.png"
                alt="Hospital discharge and post-surgical home care"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* What We Provide */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">What Our Team Provides</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-4 bg-card border border-border p-5 rounded-xl shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground/80 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">Who Benefits Most</h2>
            <p className="text-foreground/70 text-lg mb-12">
              Designed for patients transitioning from inpatient care or recovering from surgical procedures.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {idealFor.map((c) => (
                <span key={c} className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Plan a Safe Transition Home</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Contact us before or right after discharge so our team can coordinate a smooth, supportive recovery at home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center h-12 px-8 rounded-md bg-background text-primary font-bold text-sm hover:bg-background/90 transition-colors">
              Request a Consultation <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="tel:6105341414" className="inline-flex items-center justify-center h-12 px-8 rounded-md border-2 border-primary-foreground text-primary-foreground font-bold text-sm hover:bg-primary-foreground hover:text-primary transition-colors">
              <Phone className="mr-2 h-4 w-4" /> 610-534-1414
            </Link>
          </div>
          <div className="mt-10">
            <Link href="/services" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
              ← Back to All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

