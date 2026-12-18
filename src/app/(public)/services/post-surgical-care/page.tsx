import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Hospital Discharge & Post-Surgical Care | Reliant Home Health",
  description:
    "Reliant Home Health provides coordinated hospital discharge and post-surgical care at home — supporting safe recovery, mobility, medication adherence, and readmission prevention.",
};

export default function PostSurgicalCarePage() {
  return (
    <ServiceDetailTemplate
      title="Hospital Discharge & Post-Surgical Care"
      headerDescription="Seamless transition from hospital or rehabilitation facility back home, with dedicated post-operative support to help you heal safely."
      categoryBadge="Clinical & Recovery Support"
      theme="indigo"
      overviewHeading="Safe, Supported Recovery After Discharge"
      overviewParagraphs={[
        "The first days and weeks after a hospital stay or surgery are critical to a full recovery. Our hospital discharge and post-surgical care program ensures you or your loved one returns home to a well-prepared, supportive environment.",
        "Working alongside our skilled nursing and therapy teams, our caregivers assist with daily living tasks, safe mobility, meal preparation, and discharge instructions — helping prevent complications and unnecessary readmissions.",
      ]}
      imageSrc="/images/skilled_nursing.png"
      imageAlt="Hospital discharge and post-surgical home care"
      highlightsHeading="What Our Team Provides"
      highlights={[
        "Smooth hospital-to-home discharge transitions",
        "Post-operative recovery monitoring and support",
        "Assistance with bathing, dressing, and mobility",
        "Medication reminders and follow-up appointment tracking",
        "Coordination with skilled nursing and physical therapy",
        "Nutritious meal preparation and hydration support",
        "Fall prevention and safe home transfer assistance",
        "Reduced risk of avoidable hospital readmissions",
      ]}
      conditionsHeading="Who Benefits Most"
      conditionsSubtext="Designed for patients transitioning from inpatient care or recovering from surgical procedures."
      conditions={[
        "Patients discharged from hospital or rehab",
        "Post-surgical recovery (orthopedic, cardiac, general)",
        "Individuals needing short-term intensive home support",
        "Seniors recovering from acute illness or injury",
        "Families coordinating post-discharge care plans",
      ]}
      ctaHeading="Plan a Safe Transition Home"
      ctaDescription="Contact us before or right after discharge so our team can coordinate a smooth, supportive recovery at home."
      relatedServices={[
        { title: "Skilled Nursing", href: "/services/skilled-nursing" },
        { title: "Physical Therapy", href: "/services/physical-therapy" },
        { title: "Live-In & 24-Hour Care", href: "/services/live-in-care" },
      ]}
    />
  );
}
