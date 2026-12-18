import { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us | Reliant Home Health",
  description:
    "Learn about Reliant Home Health Agency Inc. — providing Medicare and Medicaid certified clinical home health care across 49 Pennsylvania counties for over 18 years.",
};

export default function AboutPage() {
  return <AboutClient />;
}
