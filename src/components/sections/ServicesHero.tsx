"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ServicesHeroProps {
  badge?: string;
  title: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundVariant?: "blue" | "dark" | "contact";
}

export function ServicesHero({
  badge = "VPR Tech Services",
  title,
  description,
  ctaText = "Get Started",
  ctaLink = "/contact",
  backgroundVariant = "blue",
}: ServicesHeroProps) {
  const bgClasses = {
    blue: "bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-600",
    dark: "bg-[#0A1628]",
    contact: "gradient-hero",
  };

  const textClasses = {
    blue: "text-white",
    dark: "text-white",
    contact: "text-white",
  };

  const badgeClasses = {
    blue: "border-white/20 bg-white/10 text-white",
    dark: "border-cyan-200/30 bg-white/10 text-cyan-200",
    contact: "border-blue-300/30 bg-white/10 text-blue-300",
  };

  const ctaVariant = {
    blue: "bg-white text-blue-700 shadow-[0_15px_40px_rgba(255,255,255,0.18)] hover:shadow-[0_20px_50px_rgba(255,255,255,0.25)]",
    dark: "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 hover:bg-white",
    contact: "bg-white text-blue-700 shadow-[0_15px_40px_rgba(255,255,255,0.18)] hover:shadow-[0_20px_50px_rgba(255,255,255,0.25)]",
  };

  return (
    <section className={`relative overflow-hidden ${bgClasses[backgroundVariant]} py-16 md:py-24`}>
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-300/10 blur-3xl" />
      </div>
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className={`inline-flex items-center rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] backdrop-blur-xl ${badgeClasses[backgroundVariant]}`}>
              {badge}
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`text-4xl font-bold leading-tight tracking-[-0.04em] md:text-5xl ${textClasses[backgroundVariant]}`}
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`mx-auto mt-6 max-w-3xl text-lg leading-relaxed md:text-xl ${backgroundVariant === "blue" ? "text-white/85" : "text-slate-300"}`}
          >
            {description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10"
          >
            <a
              href={ctaLink}
              className={`group inline-flex items-center gap-2 rounded-2xl px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 ${ctaVariant[backgroundVariant]}`}
            >
              {ctaText}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
