import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Reliant Home Health | Professional Home Care Services",
  description:
    "Providing compassionate, professional home health care services across 49 Pennsylvania counties with over 18 years of clinical excellence.",
  openGraph: {
    title: "Reliant Home Health Agency, Inc. | Home Health Care Across PA",
    description:
      "Medicare & Medicaid Certified skilled nursing, therapy, and personal care across 49 Pennsylvania counties. Call 610-534-1414.",
    type: "website",
    locale: "en_US",
    siteName: "Reliant Home Health Agency, Inc.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reliant Home Health Agency, Inc.",
    description:
      "Compassionate home health care across 49 Pennsylvania counties. Over 18 years of clinical excellence.",
  },
};

const prefsInitScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem('reliant-theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var savedScale = localStorage.getItem('reliant-text-scale');
    if (savedScale === 'xlarge') {
      document.documentElement.classList.add('text-scale-xl');
      document.documentElement.style.fontSize = '20px';
    } else if (savedScale === 'large') {
      document.documentElement.classList.add('text-scale-lg');
      document.documentElement.style.fontSize = '18.5px';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
