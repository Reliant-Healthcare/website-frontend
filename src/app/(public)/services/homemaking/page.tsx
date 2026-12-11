import { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Homemaking & Household Assistance | Reliant Home Health",
  description: "Reliant Home Health offers dependable homemaking and household assistance — light housekeeping, laundry, meal preparation, and grocery shopping — to keep your home safe and comfortable.",
};

const highlights = [
  "Light housekeeping, dusting, and vacuuming",
  "Laundry, linen changing, and bed making",
  "Meal planning, preparation, and kitchen cleanup",
  "Grocery shopping and household supply errands",
  "Dishwashing and kitchen organization",
  "Trash removal and clutter-free walkway upkeep",
  "Home safety and fall-hazard awareness",
  "Flexible scheduling tailored to household needs",
];

const idealFor = [
  "Seniors maintaining an independent home",
  "Patients recovering from illness or surgery",
  "Individuals with limited mobility or fatigue",
  "Clients with chronic conditions",
  "Families needing reliable household upkeep",
];

export default function HomemakingPage() {
  return (
    <div className="bg-background">
      <PageHeader
        title="Homemaking & Household Assistance"
        description="Practical, dependable help with daily household chores, meal preparation, and errands so your home stays clean, organized, and safe."
      />

      {/* Overview + Image */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                A Clean, Safe &amp; Comfortable Home Environment
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                Keeping up with everyday household tasks can become challenging due to aging, mobility limitations, or recovery from a medical event. Our homemaking and household assistance services take the stress out of daily upkeep.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Our trained caregivers handle light housekeeping, laundry, nutritious meal preparation, and grocery errands with care and respect — helping clients live comfortably and safely in a tidy, welcoming home.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden h-80 shadow-xl">
              <img
                src="/images/occupational_therapy.png"
                alt="Caregiver assisting with homemaking and household tasks"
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
              Our homemaking services are ideal for anyone needing an extra hand to keep their home running smoothly.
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
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Get Help Around the House</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Contact our care coordinators to set up a customized homemaking and household assistance schedule.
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

