import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Live-In & 24-Hour Care | Reliant Home Health",
  description:
    "Reliant Home Health provides dependable live-in and 24-hour home care — offering continuous, around-the-clock supervision, personal care, and safety support at home.",
};

export default function LiveInCarePage() {
  return (
    <ServiceDetailTemplate
      title="Live-In & 24-Hour Care"
      headerDescription="Dedicated, around-the-clock care in the comfort of home — giving clients continuous support and families complete peace of mind day and night."
      categoryBadge="24/7 Continuous Care"
      theme="orange"
      overviewHeading="Around-the-Clock Care Without Leaving Home"
      overviewParagraphs={[
        "When intermittent visits are not enough, our live-in and 24-hour care programs provide continuous, personalized support right in your loved one's own home. Whether through rotating 24-hour shift teams or a dedicated live-in caregiver, someone is always there to help.",
        "From morning routines and daytime activities to overnight safety and reassurance, we help clients remain safely at home with dignity, comfort, and uninterrupted care.",
      ]}
      imageSrc="/images/why_choose_us.png"
      imageAlt="Live-in and 24-hour home care support"
      highlightsHeading="What Our Team Provides"
      highlights={[
        "Continuous 24-hour shift care or live-in caregiver coverage",
        "Daytime and overnight safety monitoring",
        "Personal care, bathing, grooming, and toileting assistance",
        "Mobility, transferring, and fall-prevention support",
        "Medication reminders and routine health observations",
        "Meal preparation, feeding assistance, and hydration",
        "Light housekeeping and laundry upkeep",
        "Consistent companionship and peace of mind for families",
      ]}
      conditionsHeading="Who Benefits Most"
      conditionsSubtext="Ideal for clients who require continuous supervision, overnight assistance, or full-time daily support."
      conditions={[
        "Seniors needing around-the-clock supervision",
        "Individuals with dementia or memory care needs",
        "High fall-risk clients requiring overnight assistance",
        "Patients with complex or progressive chronic conditions",
        "Families wanting an alternative to facility placement",
      ]}
      ctaHeading="Arrange 24-Hour or Live-In Care"
      ctaDescription="Speak with our care coordinators to design a continuous care schedule tailored to your loved one's needs."
      relatedServices={[
        { title: "Personal Care (HHA / CNA)", href: "/services/personal-care" },
        { title: "Respite Care", href: "/services/respite-care" },
        { title: "Skilled Nursing", href: "/services/skilled-nursing" },
      ]}
    />
  );
}
