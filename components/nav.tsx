"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/pitches", label: "Pitches" },
  { href: "/sharks", label: "Sharks" },
  { href: "/stats", label: "Stats" },
  { href: "/compare", label: "Compare" },
];

export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  return (
    <nav className={cn(
      "sticky top-0 z-40 backdrop-blur-xl transition-colors duration-300",
      isHome
        ? "bg-transparent border-b border-white/10"
        : "bg-[var(--background)]/80 border-b border-[var(--border)]"
    )}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <span className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg text-white text-sm font-bold tracking-tight",
              isHome ? "bg-white/15 backdrop-blur-sm" : "bg-accent-600"
            )}>
              ST
            </span>
            <span className={cn(
              "text-lg font-bold tracking-tight",
              isHome ? "text-white" : "text-[var(--foreground)]"
            )}>
              Shark Tank
              <span className={cn(
                "ml-1",
                isHome ? "text-gold-400" : "text-gold-500 dark:text-gold-400"
              )}>India</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150",
                    active
                      ? isHome ? "text-white" : "text-accent-600 dark:text-accent-500"
                      : isHome
                        ? "text-white/60 hover:text-white hover:bg-white/10"
                        : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--subtle)]"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className={cn(
                      "absolute inset-x-3 -bottom-[calc(0.5rem+1px)] h-0.5 rounded-full",
                      isHome ? "bg-white" : "bg-accent-600 dark:bg-gold-400"
                    )} />
                  )}
                </Link>
              );
            })}
            <div className={cn(
              "ml-2 pl-2 border-l",
              isHome ? "border-white/20" : "border-[var(--border)]"
            )}>
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile toggle */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--subtle)] hover:text-[var(--foreground)] transition-colors duration-150 pressable"
              aria-label="Toggle menu"
            >
              <svg
                className="h-5 w-5 transition-transform duration-250 ease-[var(--ease-out)]"
                style={{ transform: mobileOpen ? "rotate(90deg)" : "rotate(0deg)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu — animated with grid-rows */}
      <div
        className={cn(
          "md:hidden grid border-t transition-[grid-template-rows] duration-250 ease-[var(--ease-out)]",
          isHome
            ? "border-white/10 bg-black/60 backdrop-blur-xl"
            : "border-[var(--border)] bg-[var(--background)]",
          mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-4 py-3 space-y-1">
            {links.map((link, i) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-medium transition-[colors,opacity,transform] duration-200",
                    active
                      ? isHome
                        ? "bg-white/10 text-white"
                        : "bg-accent-50 text-accent-600 dark:bg-accent-900/20 dark:text-accent-500"
                      : isHome
                        ? "text-white/60 hover:bg-white/10 hover:text-white"
                        : "text-[var(--muted)] hover:bg-[var(--subtle)] hover:text-[var(--foreground)]",
                    mobileOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-1"
                  )}
                  style={{
                    transitionDelay: mobileOpen ? `${i * 50}ms` : "0ms",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
