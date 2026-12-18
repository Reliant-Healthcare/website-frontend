import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Reliant Home Health | Compassionate Home Care Across Pennsylvania",
  description:
    "Reliant Home Health Agency Inc. provides skilled nursing, physical therapy, occupational therapy, speech therapy, and compassionate personal care across 49 Pennsylvania counties.",
};

export default function Home() {
  return <HomeClient />;
}
