import { Metadata } from "next";
import TrainingClient from "@/components/TrainingClient";

export const metadata: Metadata = {
  title: "Learning Center & Training Portal | Reliant Home Health",
  description:
    "Empowering healthcare professionals with state-of-the-art clinical training, continuing education units (CEUs), and instant digital certificates.",
};

export default function TrainingPortal() {
  return <TrainingClient />;
}
