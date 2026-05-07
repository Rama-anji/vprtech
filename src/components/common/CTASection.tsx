"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

type CTASectionProps = {
  title?: string;
  description?: string;
  href?: string;
  label?: string;
};

export function CTASection({
  title = "Ready To Build Your Next Technology Advantage?",
  description = "Partner with VPR Tech to accelerate innovation, scale delivery, and build high-performing digital solutions with confidence.",
  href = "/contact",
  label = "Schedule A Consultation",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-600 py-20 md:py-20">
      
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-300/10 blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          
          {/* Small Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-xl">
            Trusted By Modern Enterprises
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-white md:text-4xl">
            {title}
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">
            {description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            
            <Link
              href={href}
              className="group inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 font-semibold text-blue-700 shadow-[0_15px_40px_rgba(255,255,255,0.18)] transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(255,255,255,0.25)]"
            >
              {label}

              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <button className="rounded-2xl border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/15">
              Talk To Experts
            </button>
          </div>

          {/* Bottom Trust Text */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/75">
            <span>✔ Enterprise Delivery</span>
            <span>✔ Global Talent Network</span>
            <span>✔ AI & Cloud Expertise</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}