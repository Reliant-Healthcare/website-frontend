import Link from "next/link";
import Image from "next/image";
import { Home, HeartPulse, Briefcase, Phone, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-hero-mesh flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-28 -left-28 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 w-96 h-96 rounded-full bg-rose-500/15 blur-3xl animate-pulse-glow" />

      <div className="max-w-xl w-full bg-card/95 backdrop-blur-xl border border-border rounded-3xl shadow-2xl p-8 sm:p-10 text-center relative z-10 overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#b81422] via-[#2563eb] to-[#0d9488]" />

        <Link href="/" className="inline-flex justify-center mb-6">
          <div className="relative w-44 h-12 rounded-xl dark:bg-white/95 dark:px-2.5 dark:py-1 dark:shadow-md">
            <Image
              src="/reliant-logo.png"
              alt="Reliant Home Health Agency, Inc."
              fill
              sizes="176px"
              className="object-contain p-0.5"
              priority
            />
          </div>
        </Link>

        <div className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-[#c21825] dark:text-rose-400 text-xs font-extrabold uppercase tracking-wider mb-4">
          Error 404 · Page Not Found
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-3">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base mb-8 leading-relaxed">
          The page you&apos;re looking for may have moved or no longer exists. Let&apos;s get you back to the care or career information you need.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-7">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 p-3.5 rounded-2xl border border-border bg-background hover:border-primary/50 hover:text-primary text-sm font-bold transition-all"
          >
            <Home className="w-4 h-4 text-primary" />
            Home
          </Link>
          <Link
            href="/services"
            className="flex items-center justify-center gap-2 p-3.5 rounded-2xl border border-border bg-background hover:border-primary/50 hover:text-primary text-sm font-bold transition-all"
          >
            <HeartPulse className="w-4 h-4 text-[#c21825]" />
            Our Services
          </Link>
          <Link
            href="/careers"
            className="flex items-center justify-center gap-2 p-3.5 rounded-2xl border border-border bg-background hover:border-primary/50 hover:text-primary text-sm font-bold transition-all"
          >
            <Briefcase className="w-4 h-4 text-emerald-600" />
            Careers
          </Link>
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 p-3.5 rounded-2xl border border-border bg-background hover:border-primary/50 hover:text-primary text-sm font-bold transition-all"
          >
            <Phone className="w-4 h-4 text-teal-600" />
            Contact Us
          </Link>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-gradient-to-r from-[#b81422] to-[#dc2626] text-white font-bold text-sm shadow-lg shadow-red-900/20 hover:-translate-y-0.5 transition-all"
        >
          Request Care or Speak with Us
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

