import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Physical Therapy Services | Reliant Home Health",
  description:
    "Reliant Home Health's licensed physical therapists deliver personalized rehabilitation programs to restore mobility, strength, and independence — at home.",
};

export default function PhysicalTherapyPage() {
  return (
    <ServiceDetailTemplate
      title="Physical Therapy"
      headerDescription="Regain your strength, mobility, and independence with personalized physical therapy programs delivered by licensed therapists in your home."
      categoryBadge="Therapy & Rehabilitation"
      theme="blue"
      overviewHeading="Rehabilitation on Your Terms"
      overviewParagraphs={[
        "Recovering from surgery, an injury, or a debilitating illness is challenging. Our licensed physical therapists come to your home to eliminate the transportation burden and deliver tailored, effective therapy in your own space.",
        "We evaluate your current functional abilities, set realistic goals in partnership with you and your physician, and design a progressive therapy plan to get you moving safely and confidently again.",
      ]}
      imageSrc="/images/physical_therapy.png"
      imageAlt="Physical therapist helping patient exercise"
      highlightsHeading="Our Physical Therapy Services"
      highlights={[
        "Post-surgical and post-injury rehabilitation",
        "Balance and fall-prevention training",
        "Gait training and walking re-education",
        "Strength and endurance restoration programs",
        "Pain reduction through therapeutic exercises",
        "Home safety evaluation and modification guidance",
        "Assistive device training (canes, walkers, wheelchairs)",
        "Manual therapy and therapeutic massage",
      ]}
      conditionsHeading="Conditions We Treat"
      conditionsSubtext="Our therapists are experienced in treating a broad range of physical conditions."
      conditions={[
        "Orthopedic surgery recovery",
        "Hip & knee replacement rehab",
        "Stroke and neurological recovery",
        "Parkinson's disease management",
        "Lower back pain and spinal conditions",
        "Arthritis management",
        "Sports and traumatic injuries",
      ]}
      ctaHeading="Start Your Recovery Today"
      ctaDescription="Our licensed therapists are ready to build a customized recovery plan that fits your lifestyle and goals."
      relatedServices={[
        { title: "Occupational Therapy", href: "/services/occupational-therapy" },
        { title: "Hospital Discharge Care", href: "/services/post-surgical-care" },
        { title: "Skilled Nursing", href: "/services/skilled-nursing" },
      ]}
    />
  );
}
