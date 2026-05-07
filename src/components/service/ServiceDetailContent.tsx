"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import type { Service } from "@/data/site";

interface ServiceDetailContentProps {
  service: Service;
}

export function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  return (
    <>
      {/* Hero Section - Premium */}
      <section className="relative overflow-hidden bg-[#050816] py-20 md:py-24">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.25]"
            style={{ backgroundImage: `url('${service.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/80 via-[#050816]/70 to-[#050816]/60" />
          <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-3xl" />
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/services" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                <ArrowLeft className="size-4" />
                Back to Services
              </Link>
            </motion.div>

            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 backdrop-blur-xl">
                  {service.category}
                </span>
                <h1 className="mt-6 text-4xl font-bold leading-tight tracking-[-0.04em] text-white md:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                  {service.summary}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src={service.image}
                    alt={`${service.title} consulting and delivery`}
                    width={900}
                    height={520}
                    className="h-80 w-full object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Details */}
      <section className="relative bg-white py-20 md:py-24">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-1/3 h-96 bg-gradient-to-b from-blue-100/40 to-transparent" />
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Overview Panel */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="rounded-3xl border border-gray-200 bg-gradient-to-br from-slate-50 to-white p-8 md:p-10 shadow-xl"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Service Overview</h2>
                <p className="text-lg leading-relaxed text-slate-600 mb-8">
                  {service.overview}
                </p>

                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-4">
                  Technologies & Expertise
                </h3>
                <div className="flex flex-wrap gap-3">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-blue-300 hover:bg-blue-50 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Capabilities & Benefits */}
              <div className="grid gap-6 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-xl"
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Key Capabilities</h2>
                  <ul className="space-y-4">
                    {service.features.map((item) => (
                      <li key={item} className="flex gap-3 text-slate-600">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-600" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-xl"
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Business Benefits</h2>
                  <ul className="space-y-4">
                    {service.benefits.map((item) => (
                      <li key={item} className="flex gap-3 text-slate-600">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <ServicesGrid showHeader={true} background="light" excludeSlug={service.slug} />
    </>
  );
}