"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import Link from "next/link";
import Image from "next/image";
import { LogOut, User, Loader2, Home } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import TextScaleToggle from "@/components/TextScaleToggle";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuthStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isMounted, isAuthenticated, router]);

  if (!isMounted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-card/95 backdrop-blur-md border-b border-border sticky top-0 z-40 shadow-sm">
        <div className="h-1 w-full bg-gradient-to-r from-[#b81422] via-[#2563eb] to-[#0d9488]" />
        <div className="container mx-auto px-4 max-w-5xl h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/portal" className="flex items-center gap-2.5 group">
              <div className="relative w-36 h-10 rounded-lg dark:bg-white/95 dark:px-2 dark:py-0.5 dark:shadow-sm">
                <Image
                  src="/reliant-logo.png"
                  alt="Reliant Home Health Agency"
                  fill
                  sizes="144px"
                  className="object-contain p-0.5"
                  priority
                />
              </div>
            </Link>
            <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
              Candidate Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors px-2.5 py-1.5 rounded-lg hover:bg-secondary"
            >
              <Home className="w-3.5 h-3.5" />
              Website
            </Link>

            <TextScaleToggle />
            <ThemeToggle />

            <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground border-l border-border pl-3">
              <User className="w-4 h-4 text-primary" />
              <span className="text-foreground font-semibold">
                {user?.firstName} {user?.lastName}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-destructive transition-colors px-2.5 py-1.5 rounded-lg hover:bg-destructive/10 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col min-h-0">{children}</main>
    </div>
  );
}
