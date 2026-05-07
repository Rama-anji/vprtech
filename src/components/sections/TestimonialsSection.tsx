"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { testimonials } from "@/data/site";

export function TestimonialsSection() {
  const items = [...testimonials, ...testimonials];

  return (
    <section className="overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Client Outcomes"
          title="Trusted by leaders building resilient digital businesses"
          description="Clients work with VPR Tech when they need strategy, execution, and engineering judgment in the same room."
        />
      </div>
      <div className="relative">
        <motion.div
          className="flex gap-6 px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {items.map((testimonial, index) => (
            <article
              key={`${testimonial.name}-${index}`}
              className="w-[320px] shrink-0 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:w-[420px]"
            >
              <div className="mb-5 flex gap-1 text-amber-400">
                {Array.from({ length: testimonial.rating }).map((_, star) => (
                  <Star key={star} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-gray-600">&quot;{testimonial.content}&quot;</p>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 text-sm font-black text-white">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0a1628]">{testimonial.name}</h3>
                  <p className="text-xs text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
