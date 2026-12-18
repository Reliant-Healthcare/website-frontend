import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Companion Care Services | Reliant Home Health",
  description:
    "Reliant Home Health provides compassionate companion care services — social engagement, errands, mealtime companionship, and safety supervision — to help loved ones thrive at home.",
};

export default function CompanionCarePage() {
  return (
    <ServiceDetailTemplate
      title="Companion Care Services"
      headerDescription="Warm, dependable companionship and everyday support to keep your loved one socially engaged, safe, and comfortable at home."
      categoryBadge="Daily Support & Companionship"
      theme="amber"
      overviewHeading="Meaningful Connection & Everyday Support"
      overviewParagraphs={[
        "Emotional well-being and social connection are just as important as physical health. Our companion care services pair your loved one with a caring, vetted caregiver who brings warmth, conversation, and reliable day-to-day support into the home.",
        "From sharing meals and enjoying favorite hobbies to accompanying clients on errands and appointments, our companions help seniors and adults maintain an active, fulfilling routine in familiar surroundings.",
      ]}
      imageSrc="/images/social_services.png"
      imageAlt="Caregiver providing companion care"
      highlightsHeading="What Our Team Provides"
      highlights={[
        "Friendly conversation and social engagement",
        "Accompaniment to medical appointments and errands",
        "Mealtime companionship and nutrition encouragement",
        "Recreational activities, games, and reading",
        "Light walking and safe outdoor time",
        "Daily routine check-ins and safety supervision",
        "Medication reminders and schedule support",
        "Communication and updates for family members",
      ]}
      conditionsHeading="Who Benefits Most"
      conditionsSubtext="Our companion care services are ideal for individuals who want friendly, dependable support at home."
      conditions={[
        "Seniors living alone",
        "Individuals experiencing loneliness or isolation",
        "Loved ones needing gentle daily oversight",
        "Clients needing transportation & errand support",
        "Families seeking extra peace of mind",
      ]}
      ctaHeading="Arrange Companion Care Today"
      ctaDescription="Talk to us today to match your loved one with a compassionate companion caregiver on a schedule that fits your family."
      relatedServices={[
        { title: "Homemaking & Household Assistance", href: "/services/homemaking" },
        { title: "Personal Care (HHA / CNA)", href: "/services/personal-care" },
        { title: "Respite Care", href: "/services/respite-care" },
      ]}
    />
  );
}
