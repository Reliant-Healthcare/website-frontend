import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Occupational Therapy Services | Reliant Home Health",
  description:
    "Reliant Home Health's occupational therapists help patients rebuild independence in daily activities, safely adapt their home environment, and regain confidence.",
};

export default function OccupationalTherapyPage() {
  return (
    <ServiceDetailTemplate
      title="Occupational Therapy"
      headerDescription="Rebuild your independence and confidence in daily living with certified occupational therapists who come directly to your home."
      categoryBadge="Therapy & Rehabilitation"
      theme="violet"
      overviewHeading="Independence Restored at Home"
      overviewParagraphs={[
        "Illness, injury, or age-related changes can make it difficult to manage the everyday tasks you once took for granted. Our occupational therapists specialize in helping you rediscover your ability to live independently and meaningfully.",
        "We evaluate your home environment and daily routines to identify barriers, then develop a personalized program that improves your safety, efficiency, and quality of life — right where you live.",
      ]}
      imageSrc="/images/occupational_therapy.png"
      imageAlt="Occupational therapist helping patient with daily tasks"
      highlightsHeading="Our Occupational Therapy Services"
      highlights={[
        "Daily living skills assessment and re-training",
        "Dressing, grooming, bathing, and meal preparation support",
        "Fine motor skills and hand function rehabilitation",
        "Cognitive rehabilitation for stroke and brain injury",
        "Home safety evaluation and adaptive equipment training",
        "Energy conservation and work simplification techniques",
        "Adaptive tools and assistive technology training",
        "Caregiver education and family training",
      ]}
      conditionsHeading="Conditions We Address"
      conditionsSubtext="Our occupational therapists work with patients across a wide range of diagnoses and functional challenges."
      conditions={[
        "Stroke and brain injury recovery",
        "Dementia and cognitive decline",
        "Parkinson's disease",
        "Multiple sclerosis (MS)",
        "Orthopedic surgery recovery",
        "Spinal cord injuries",
        "Vision or sensory impairments",
      ]}
      ctaHeading="Reclaim Your Independence"
      ctaDescription="Talk to our team today to learn how occupational therapy can make daily living safer and more fulfilling for you or your loved one."
      relatedServices={[
        { title: "Physical Therapy", href: "/services/physical-therapy" },
        { title: "Speech Therapy", href: "/services/speech-therapy" },
        { title: "Personal Care (HHA / CNA)", href: "/services/personal-care" },
      ]}
    />
  );
}
