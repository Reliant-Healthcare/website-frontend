import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Medical Social Services | Reliant Home Health",
  description:
    "Reliant Home Health's licensed medical social workers provide counseling, resource navigation, and emotional support to help patients and families navigate complex healthcare challenges.",
};

export default function MedicalSocialServicesPage() {
  return (
    <ServiceDetailTemplate
      title="Medical Social Services"
      headerDescription="Our licensed medical social workers provide the emotional support, counseling, and community resources needed to help patients and families navigate complex healthcare challenges."
      categoryBadge="Clinical & Support Services"
      theme="teal"
      overviewHeading="Whole-Person Support for You and Your Family"
      overviewParagraphs={[
        "Healthcare challenges are rarely just physical. Fear, financial pressure, caregiver fatigue, and emotional distress are equally real barriers to recovery. Our licensed clinical social workers address all dimensions of well-being to help you navigate your healthcare journey with clarity and confidence.",
        "Working closely with your entire care team, our social workers develop comprehensive psychosocial plans, connect you with vital community resources, and provide the emotional support that makes a genuine difference.",
      ]}
      imageSrc="/images/social_services.png"
      imageAlt="Social worker meeting with elderly patient"
      highlightsHeading="How We Support You"
      highlights={[
        "Psychosocial assessment and care planning",
        "Emotional support and counseling for patients and families",
        "Community resource identification and referrals",
        "Assistance navigating healthcare systems and insurance",
        "Advance care planning and end-of-life support",
        "Crisis intervention and safety planning",
        "Caregiver stress assessment and support",
        "Coordination with community organizations and support groups",
      ]}
      conditionsHeading="Situations We Help With"
      conditionsSubtext="Our social workers are experienced in supporting patients and families across a wide range of difficult circumstances."
      conditions={[
        "Chronic illness management",
        "Terminal diagnoses and palliative care",
        "Post-stroke recovery support",
        "Caregiver burnout and family stress",
        "Mental health and depression",
        "Social isolation and loneliness",
        "Housing or financial hardship",
      ]}
      ctaHeading="We're Here for You"
      ctaDescription="You don't have to navigate this alone. Reach out today to speak with a compassionate member of our social services team."
      relatedServices={[
        { title: "Respite Care", href: "/services/respite-care" },
        { title: "Companion Care Services", href: "/services/companion-care" },
        { title: "Skilled Nursing", href: "/services/skilled-nursing" },
      ]}
    />
  );
}
