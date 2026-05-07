"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, X } from "lucide-react";
import { useState } from "react";

import { contactEmail, navLinks, siteData } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white text-white shadow-xl shadow-slate-950/10 backdrop-blur">
 

      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-6">
       <Link
  href="/"
  className="flex items-center gap-3"
  onClick={() => setMobileOpen(false)}
>
  <img
    src="/vp-logo.png"
    alt="VPR Tech Logo"
    className="h-14 w-auto object-contain"
  />

  <span className="text-lg font-semibold tracking-tight text-white">
    {siteData.company}
  </span>
</Link>

        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-semibold text-gray-700 transition hover:text-gray-900"
              >
                <span className={cn("relative inline-block", active && "text-gray-900")}>
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" />
                  )}
                </span>
              </Link>
            );
          })}
        </div>

        <Link
          href="/contact"
          className="hidden rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 transition hover:-translate-y-0.5 hover:shadow-xl xl:inline-flex"
        >
          Start a Conversation
        </Link>

        <button
          type="button"
          className="rounded-xl border border-gray-300 p-2 text-gray-700 transition hover:bg-gray-100 xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {mobileOpen ? (
        <div className="border-t border-gray-200 bg-white px-5 py-4 shadow-xl xl:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:text-gray-900"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className={cn("relative inline-block", active && "text-gray-900")}>
                    {link.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
