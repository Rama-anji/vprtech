"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Cloud, Database, Layers3, ShieldCheck, Workflow } from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { services } from "@/data/site";

const iconMap = {
  "ai-automation": Bot,
  "data-analytics": Database,
  "digital-transformation": Layers3,
  "enterprise-security": ShieldCheck,
  devops: Workflow,
  "cloud-infrastructure": Cloud,
};

export function ServicesSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="What We Do"
          title="Core expertise for modern enterprises"
          description="A practical suite of AI, data, cloud, security, and engineering services designed to move from strategy to implementation."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.slug as keyof typeof iconMap];
            return (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0 transition group-hover:opacity-100" />
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="size-7" />
                  </div>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-500">{service.category}</span>
                </div>
                <h3 className="mb-3 text-xl font-black text-[#0a1628]">{service.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-gray-500">{service.summary}</p>
                {!compact ? (
                  <div className="mb-6 flex flex-wrap gap-2">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="rounded-full border border-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
                <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-blue-600">
                  View Details
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
