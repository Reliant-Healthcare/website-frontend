import { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Live-In & 24-Hour Care | Reliant Home Health",
  description: "Reliant Home Health provides dependable live-in and 24-hour home care — offering continuous, around-the-clock supervision, personal care, and safety support at home.",
};

const highlights = [
  "Continuous 24-hour shift care or live-in caregiver coverage",
  "Daytime and overnight safety monitoring",
  "Personal care, bathing, grooming, and toileting assistance",
  "Mobility, transferring, and fall-prevention support",
  "Medication reminders and routine health observations",
  "Meal preparation, feeding assistance, and hydration",
  "Light housekeeping and laundry upkeep",
  "Consistent companionship and peace of mind for families",
];

const idealFor = [
  "Seniors needing around-the-clock supervision",
  "Individuals with dementia or memory care needs",
  "High fall-risk clients requiring overnight assistance",
  "Patients with complex or progressive chronic conditions",
  "Families wanting an alternative to facility placement",
];

export default function LiveInCarePage() {
  return (
    <div className="bg-background">
      <PageHeader
        title="Live-In & 24-Hour Care"
        description="Dedicated, around-the-clock care in the comfort of home — giving clients continuous support and families complete peace of mind day and night."
      />

      {/* Overview + Image */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Around-the-Clock Care Without Leaving Home
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                When intermittent visits are not enough, our live-in and 24-hour care programs provide continuous, personalized support right in your loved one&apos;s own home. Whether through rotating 24-hour shift teams or a dedicated live-in caregiver, someone is always there to help.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                From morning routines and daytime activities to overnight safety and reassurance, we help clients remain safely at home with dignity, comfort, and uninterrupted care.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden h-80 shadow-xl">
              <img
                src="/images/why_choose_us.png"
                alt="Live-in and 24-hour home care support"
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
              Ideal for clients who require continuous supervision, overnight assistance, or full-time daily support.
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
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Arrange 24-Hour or Live-In Care</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Speak with our care coordinators to design a continuous care schedule tailored to your loved one&apos;s needs.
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

