"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

type ConversionBannerProps = {
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  variant?: "primary" | "secondary";
};

export function ConversionBanner({
  title,
  description,
  ctaText,
  ctaHref,
  variant = "primary",
}: ConversionBannerProps) {
  return (
    <section
      className={`relative overflow-hidden ${
        variant === "primary"
          ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white"
          : "gradient-light text-gray-900"
      }`}
    >
      <div className="absolute inset-0 bg-grid-white/10" />
      <div className="section-container relative py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Limited Time Offer
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {title}
          </h2>
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            {description}
          </p>
          <Link
            href={ctaHref}
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
              variant === "primary"
                ? "bg-white text-gray-900 hover:bg-gray-100"
                : "btn-primary"
            }`}
          >
            {ctaText}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
