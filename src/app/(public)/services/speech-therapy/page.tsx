import { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Speech Therapy Services | Reliant Home Health",
  description:
    "Reliant Home Health's licensed speech-language pathologists treat communication disorders, voice conditions, and swallowing difficulties in the comfort of your home.",
};

export default function SpeechTherapyPage() {
  return (
    <ServiceDetailTemplate
      title="Speech Therapy"
      headerDescription="Regain your voice, communication, and swallowing abilities with licensed speech-language pathologists who deliver specialized therapy in your home."
      categoryBadge="Therapy & Rehabilitation"
      theme="sky"
      overviewHeading="Find Your Voice Again"
      overviewParagraphs={[
        "Communication is fundamental to human connection, quality of life, and safety. When a stroke, injury, or illness affects your ability to speak, swallow, or understand language, our licensed speech-language pathologists are here to help.",
        "We conduct thorough evaluations and develop targeted, evidence-based treatment plans that progress at your pace — all in the privacy and comfort of your home.",
      ]}
      imageSrc="/images/speech_therapy.png"
      imageAlt="Speech therapist working with patient"
      highlightsHeading="Our Speech Therapy Services"
      highlights={[
        "Articulation and language disorder treatment",
        "Voice therapy for vocal cord conditions",
        "Stuttering management and fluency therapy",
        "Dysphagia (swallowing difficulty) evaluation and treatment",
        "Cognitive-communication rehabilitation post-stroke",
        "Aphasia therapy for language recovery",
        "Augmentative and alternative communication (AAC) training",
        "Caregiver and family communication coaching",
      ]}
      conditionsHeading="Conditions We Treat"
      conditionsSubtext="Our speech-language pathologists specialize in a wide range of communication and swallowing conditions."
      conditions={[
        "Stroke and aphasia recovery",
        "Traumatic brain injury (TBI)",
        "Parkinson's disease (voice and swallowing)",
        "Dysphagia and swallowing disorders",
        "Head and neck cancer recovery",
        "Laryngeal and voice disorders",
        "Autism spectrum communication support",
      ]}
      ctaHeading="Begin Your Journey Back to Communication"
      ctaDescription="Our compassionate therapists are ready to create a personalized speech therapy plan designed around your unique needs and goals."
      relatedServices={[
        { title: "Occupational Therapy", href: "/services/occupational-therapy" },
        { title: "Physical Therapy", href: "/services/physical-therapy" },
        { title: "Medical Social Services", href: "/services/medical-social-services" },
      ]}
    />
  );
}
