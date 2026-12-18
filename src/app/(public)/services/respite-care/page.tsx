import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Respite Care Services | Reliant Home Health",
  description:
    "Reliant Home Health provides compassionate respite care to give family caregivers temporary relief while ensuring loved ones remain safe and well cared for.",
};

export default function RespiteCarePage() {
  return (
    <ServiceDetailTemplate
      title="Respite Care Services"
      headerDescription="Providing temporary, compassionate relief for primary caregivers so you can rest and recharge, knowing your loved one is in safe hands."
      categoryBadge="Family Caregiver Relief"
      theme="green"
      overviewHeading="Care for Your Loved One, Rest for You"
      overviewParagraphs={[
        "Caring for a family member can be incredibly rewarding, but it can also be physically and emotionally exhausting. Our respite care services are designed to give primary caregivers the break they need to recharge.",
        "Whether you need a few hours to run errands, a weekend away, or a longer break for a vacation, our certified professionals step in to provide the same level of care and companionship that you provide, ensuring peace of mind for everyone.",
      ]}
      imageSrc="/images/personal_care.png"
      imageAlt="Caregiver providing respite care"
      highlightsHeading="What Our Team Provides"
      highlights={[
        "Temporary relief for family caregivers",
        "Short-term and flexible care schedules",
        "Assistance with daily living activities",
        "Medication reminders and tracking",
        "Meal planning and preparation",
        "Companionship and engagement",
        "Safe and supervised environment",
        "Peace of mind for the whole family",
      ]}
      conditionsHeading="Who Benefits Most"
      conditionsSubtext="Our respite care services are ideal for family caregivers needing support and flexibility."
      conditions={[
        "Family caregivers needing a break",
        "Vacation or travel coverage",
        "Emergency or short-term relief",
        "Caregiver burnout prevention",
        "Post-hospitalization transition",
      ]}
      ctaHeading="Arrange Care for Your Loved One"
      ctaDescription="Talk to us today to discuss your loved one's care needs and find the right respite care schedule to fit your family."
      relatedServices={[
        { title: "Companion Care Services", href: "/services/companion-care" },
        { title: "Personal Care (HHA / CNA)", href: "/services/personal-care" },
        { title: "Live-In & 24-Hour Care", href: "/services/live-in-care" },
      ]}
    />
  );
}
