import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Skilled Nursing Services | Reliant Home Health",
  description:
    "Reliant Home Health's registered nurses deliver professional medical care — wound care, medication management, chronic disease monitoring, and more — in the comfort of your home.",
};

export default function SkilledNursingPage() {
  return (
    <ServiceDetailTemplate
      title="Skilled Nursing"
      headerDescription="Professional, compassionate nursing care delivered by certified Registered Nurses and Licensed Vocational Nurses — right in the comfort of your home."
      categoryBadge="Clinical & Nursing"
      theme="crimson"
      overviewHeading="Expert Medical Care at Home"
      overviewParagraphs={[
        "Our skilled nursing program connects you with experienced, licensed nurses who provide the same high-quality medical care you would receive in a clinical setting — but in the familiar and comforting environment of your own home.",
        "Every care plan is developed in close coordination with your physician to ensure your specific medical needs are met with precision, safety, and compassion.",
      ]}
      imageSrc="/images/skilled_nursing.png"
      imageAlt="Nurse caring for patient at home"
      highlightsHeading="What Our Nurses Provide"
      highlights={[
        "Wound care and post-surgical dressing management",
        "IV therapy and catheter care",
        "Medication management and administration",
        "Chronic disease monitoring (diabetes, COPD, CHF, hypertension)",
        "Vital signs monitoring and health assessments",
        "Patient and family education on health conditions",
        "Coordination with physicians and specialists",
        "Pain management consultation and support",
      ]}
      conditionsHeading="Conditions We Commonly Support"
      conditionsSubtext="Our nurses are experienced in managing a wide range of complex medical conditions."
      conditions={[
        "Post-operative recovery",
        "Congestive heart failure (CHF)",
        "Chronic obstructive pulmonary disease (COPD)",
        "Diabetes and related complications",
        "Wound care and pressure ulcers",
        "Neurological conditions",
        "Orthopedic injuries and fractures",
      ]}
      ctaHeading="Ready to Get Started?"
      ctaDescription="Our care coordinators are standing by to answer your questions and create a personalized nursing plan for your needs."
      relatedServices={[
        { title: "Hospital Discharge & Post-Surgical Care", href: "/services/post-surgical-care" },
        { title: "Physical Therapy", href: "/services/physical-therapy" },
        { title: "Personal Care (HHA / CNA)", href: "/services/personal-care" },
      ]}
    />
  );
}
