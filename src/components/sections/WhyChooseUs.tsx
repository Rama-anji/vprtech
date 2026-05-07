"use client";

import { motion } from "framer-motion";

import { SectionHeader } from "@/components/common/SectionHeader";
import { whyChooseUs } from "@/data/site";

export function WhyChooseUs() {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-blue-50/30 to-white py-20 md:py-28 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            eyebrow="Why VPR Tech"
            title="Built for enterprise teams that need pace and precision"
            description="We combine strategic consulting, premium staffing, and modern delivery frameworks to help organizations execute faster with greater confidence."
          />
        </motion.div>

        {/* Premium Circle Layout */}
        <div className="mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4 justify-items-center">
          {whyChooseUs.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -10 }}
                className="group relative flex justify-center"
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-100/50 to-indigo-100/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110" />

                {/* Circle Card */}
                <div className="relative w-[320px] h-[320px] xl:w-[340px] xl:h-[340px] rounded-full border border-blue-100 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col items-center justify-center px-10 text-center overflow-hidden">

                  {/* Hover Background */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center">
                    {/* Icon */}
                    <div className="mb-2 flex h-20 w-22 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 shadow-xl group-hover:scale-110 transition-transform duration-500">
                      <Icon className="h-10 w-10 text-white" />
                    </div>

                    {/* Reduced Title Size */}
                    <h3 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 mb-2 group-hover:text-blue-700 transition-colors duration-300 leading-snug min-h-[56px] flex items-center justify-center">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base leading-relaxed text-slate-600 group-hover:text-slate-700 transition-colors duration-300 max-w-[240px] min-h-[96px] flex items-start justify-center">
                      {item.description}
                    </p>
                  </div>

                  {/* Inner Ring */}
                  <div className="absolute inset-4 rounded-full border border-blue-50 group-hover:border-blue-200 transition-colors duration-500" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}