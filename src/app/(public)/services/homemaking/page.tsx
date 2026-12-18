import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Homemaking & Household Assistance | Reliant Home Health",
  description:
    "Reliant Home Health offers dependable homemaking and household assistance — light housekeeping, laundry, meal preparation, and grocery shopping — to keep your home safe and comfortable.",
};

export default function HomemakingPage() {
  return (
    <ServiceDetailTemplate
      title="Homemaking & Household Assistance"
      headerDescription="Practical, dependable help with daily household chores, meal preparation, and errands so your home stays clean, organized, and safe."
      categoryBadge="Home Support"
      theme="emerald"
      overviewHeading="A Clean, Safe & Comfortable Home Environment"
      overviewParagraphs={[
        "Keeping up with everyday household tasks can become challenging due to aging, mobility limitations, or recovery from a medical event. Our homemaking and household assistance services take the stress out of daily upkeep.",
        "Our trained caregivers handle light housekeeping, laundry, nutritious meal preparation, and grocery errands with care and respect — helping clients live comfortably and safely in a tidy, welcoming home.",
      ]}
      imageSrc="/images/occupational_therapy.png"
      imageAlt="Caregiver assisting with homemaking and household tasks"
      highlightsHeading="What Our Team Provides"
      highlights={[
        "Light housekeeping, dusting, and vacuuming",
        "Laundry, linen changing, and bed making",
        "Meal planning, preparation, and kitchen cleanup",
        "Grocery shopping and household supply errands",
        "Dishwashing and kitchen organization",
        "Trash removal and clutter-free walkway upkeep",
        "Home safety and fall-hazard awareness",
        "Flexible scheduling tailored to household needs",
      ]}
      conditionsHeading="Who Benefits Most"
      conditionsSubtext="Our homemaking services are ideal for anyone needing an extra hand to keep their home running smoothly."
      conditions={[
        "Seniors maintaining an independent home",
        "Patients recovering from illness or surgery",
        "Individuals with limited mobility or fatigue",
        "Clients with chronic conditions",
        "Families needing reliable household upkeep",
      ]}
      ctaHeading="Get Help Around the House"
      ctaDescription="Contact our care coordinators to set up a customized homemaking and household assistance schedule."
      relatedServices={[
        { title: "Companion Care Services", href: "/services/companion-care" },
        { title: "Personal Care (HHA / CNA)", href: "/services/personal-care" },
        { title: "Live-In & 24-Hour Care", href: "/services/live-in-care" },
      ]}
    />
  );
}
