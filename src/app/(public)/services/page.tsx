import { Metadata } from "next";
import ServicesClient from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Our Services | Reliant Home Health",
  description:
    "Explore the full range of home health care services offered by Reliant — skilled nursing, physical therapy, occupational therapy, speech therapy, medical social services, and more.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
