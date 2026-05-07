"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Code,
  Cloud,
  Shield,
  BarChart,
  Brain,
  Users,
  Briefcase,
  Server,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";

import { services } from "@/data/site";

const serviceIcons = {
  "AI": Brain,
  "Security": Shield,
  "Architecture": Building2,
  "Services": Server,
  "Marketing": BarChart,
  "Staffing": Users,
  "Cloud & DevOps": Cloud,
  "Web & Mobile": Code,
  Consulting: Briefcase,
  Infrastructure: Server,
  Analytics: BarChart,
};

type ServicesGridProps = {
  showHeader?: boolean;
  background?: "white" | "light";
  excludeSlug?: string;
};

export function ServicesGrid({
  showHeader = true,
  background = "white",
  excludeSlug,
}: ServicesGridProps) {
  const featuredServices = excludeSlug 
    ? services.filter(s => s.slug !== excludeSlug)
    : services;

  return (
    <section
      className={`${
        background === "light"
          ? "bg-gradient-to-br from-slate-50 via-blue-50/20 to-white"
          : "bg-white"
      } section-padding relative overflow-hidden`}
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-1/2 h-96 bg-gradient-to-b from-blue-100/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-96 bg-gradient-to-t from-indigo-100/30 to-transparent" />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              Premium Services
            </div>

            {/* Reduced Heading Size */}
            <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900 leading-tight mb-5">
              Technology Solutions
              <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Built for Growth
              </span>
            </h2>

            {/* Smaller Paragraph */}
            <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Strategic digital services engineered to accelerate innovation,
              scalability, and measurable business outcomes.
            </p>
          </motion.div>
        )}

{/* 6 Cards Grid */}
         <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
           {featuredServices.map((service, index) => {
            const Icon =
              serviceIcons[
                service.category as keyof typeof serviceIcons
              ] || Code;

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group block h-full"
                >
                  <div className="relative h-full bg-white rounded-3xl border border-gray-200 shadow-lg hover:shadow-2xl hover:border-blue-300 transition-all duration-500 p-8 overflow-hidden">

                    {/* Hover Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Rounded Top Highlight */}
                    <div className="absolute top-0 left-6 right-6 h-1.5 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 opacity-80" />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Category Badge */}
                      <div className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-blue-700 mb-6">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{service.category}</span>
                      </div>

                      {/* Icon */}
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors duration-300">
                        {service.title}
                      </h3>

                      {/* Description - improved hover visibility */}
                      <p className="text-gray-700 group-hover:text-gray-900 leading-relaxed mb-7 transition-colors duration-300 min-h-[84px]">
                        {service.summary}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-xs font-medium text-gray-700 group-hover:border-blue-300 group-hover:bg-blue-50 group-hover:text-blue-700 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Explore */}
                      <div className="flex items-center gap-3 text-blue-600 font-semibold uppercase text-sm tracking-wider">
                        <div className="h-px flex-1 bg-gradient-to-r from-blue-300 to-transparent" />
                        <span>Explore</span>
                        <div className="p-2 rounded-full bg-blue-50 group-hover:bg-blue-100 transition-all duration-300">
                          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>

                    {/* Corner Glow */}
                    <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

       
      </div>
    </section>
  );
}