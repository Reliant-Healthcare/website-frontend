import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Home Health Aide / CNA / Direct Care Worker Services | Reliant Home Health",
  description:
    "Reliant Home Health's certified Home Health Aides, CNAs, and Direct Care Workers provide compassionate personal care assistance with daily living activities, helping patients remain safely and comfortably at home.",
};

export default function PersonalCarePage() {
  return (
    <ServiceDetailTemplate
      title="Home Health Aide / CNA / Direct Care Worker"
      headerDescription="One unified personal care program — covering Home Health Aides, Certified Nursing Assistants, and Direct Care Workers — delivering compassionate, certified support in the comfort of your home."
      categoryBadge="Personal Care & Daily Living"
      theme="rose"
      overviewHeading="Personal Care, Your Way — At Home"
      overviewParagraphs={[
        "Maintaining independence and dignity at home is one of the most important aspects of well-being. Our certified personal care team — spanning Home Health Aides, CNAs, and Direct Care Workers — provides reliable, kind, and professional assistance tailored to each patient's needs.",
        "Every team member is rigorously screened, background-checked, and trained to Reliant's high care standards. They work seamlessly alongside our skilled nursing and therapy teams to support your comprehensive care plan.",
      ]}
      imageSrc="/images/personal_care.png"
      imageAlt="Caregiver warmly helping senior patient at home"
      roleBreakdown={{
        heading: "Understanding Each Role",
        subtitle:
          "Our personal care program combines three distinct but complementary roles under one coordinated service.",
        roles: [
          {
            title: "Home Health Aide (HHA)",
            description:
              "HHAs assist with personal care tasks like bathing, grooming, dressing, and light housekeeping, providing the hands-on support that helps patients maintain dignity and independence at home.",
            accent: "crimson",
          },
          {
            title: "Certified Nursing Assistant (CNA)",
            description:
              "CNAs work under nurse supervision to provide basic medical care — monitoring vital signs, assisting with mobility, and supporting activities of daily living — bringing clinical competence to your home.",
            accent: "emerald",
          },
          {
            title: "Direct Care Worker (DCW)",
            description:
              "DCWs provide flexible, non-clinical companionship and support — helping with errands, transportation, meal preparation, and social engagement — keeping patients connected and active in their community.",
            accent: "blue",
          },
        ],
      }}
      highlightsHeading="What Our Team Provides"
      highlights={[
        "Bathing, grooming, and personal hygiene assistance",
        "Dressing and mobility support",
        "Meal planning and light meal preparation",
        "Medication reminders and appointment tracking",
        "Light housekeeping and laundry support",
        "Companionship and social engagement",
        "Ambulation assistance and fall prevention",
        "Vital signs monitoring and health observations",
        "Errand running and transportation support",
        "Post-surgery and hospital discharge recovery support",
      ]}
      conditionsHeading="Who Benefits Most"
      conditionsSubtext="Our personal care services are ideal for a wide range of situations and conditions."
      conditions={[
        "Seniors aging in place",
        "Post-surgery recovery support",
        "Patients with chronic illness",
        "Individuals with physical disabilities",
        "Respite care for family caregivers",
        "Patients transitioning from hospital to home",
      ]}
      ctaHeading="Arrange Care for Your Loved One"
      ctaDescription="Talk to us today to discuss your loved one's care needs and find the right personal care schedule to fit your family."
      relatedServices={[
        { title: "Companion Care Services", href: "/services/companion-care" },
        { title: "Live-In & 24-Hour Care", href: "/services/live-in-care" },
        { title: "Respite Care", href: "/services/respite-care" },
      ]}
    />
  );
}
