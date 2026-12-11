import { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Companion Care Services | Reliant Home Health",
  description: "Reliant Home Health provides compassionate companion care services — social engagement, errands, mealtime companionship, and safety supervision — to help loved ones thrive at home.",
};

const highlights = [
  "Friendly conversation and social engagement",
  "Accompaniment to medical appointments and errands",
  "Mealtime companionship and nutrition encouragement",
  "Recreational activities, games, and reading",
  "Light walking and safe outdoor time",
  "Daily routine check-ins and safety supervision",
  "Medication reminders and schedule support",
  "Communication and updates for family members",
];

const idealFor = [
  "Seniors living alone",
  "Individuals experiencing loneliness or isolation",
  "Loved ones needing gentle daily oversight",
  "Clients needing transportation & errand support",
  "Families seeking extra peace of mind",
];

export default function CompanionCarePage() {
  return (
    <div className="bg-background">
      <PageHeader
        title="Companion Care Services"
        description="Warm, dependable companionship and everyday support to keep your loved one socially engaged, safe, and comfortable at home."
      />

      {/* Overview + Image */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Meaningful Connection &amp; Everyday Support
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                Emotional well-being and social connection are just as important as physical health. Our companion care services pair your loved one with a caring, vetted caregiver who brings warmth, conversation, and reliable day-to-day support into the home.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                From sharing meals and enjoying favorite hobbies to accompanying clients on errands and appointments, our companions help seniors and adults maintain an active, fulfilling routine in familiar surroundings.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden h-80 shadow-xl">
              <img
                src="/images/social_services.png"
                alt="Caregiver providing companion care"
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
              Our companion care services are ideal for individuals who want friendly, dependable support at home.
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
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Arrange Companion Care Today</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Talk to us today to match your loved one with a compassionate companion caregiver on a schedule that fits your family.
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

