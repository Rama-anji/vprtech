"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Globe2,
  Award,
} from "lucide-react";

const clientLogos = [
  { name: "Northstar", logo: "https://placehold.co/140x70/F8FAFC/111827?text=Northstar" },
  { name: "Meridian", logo: "https://placehold.co/140x70/F8FAFC/111827?text=Meridian" },
  { name: "CloudAxis", logo: "https://placehold.co/140x70/F8FAFC/111827?text=CloudAxis" },
  { name: "ForgeWorks", logo: "https://placehold.co/140x70/F8FAFC/111827?text=ForgeWorks" },
  { name: "NovaCore", logo: "https://placehold.co/140x70/F8FAFC/111827?text=NovaCore" },
  { name: "TechFlow", logo: "https://placehold.co/140x70/F8FAFC/111827?text=TechFlow" },
  { name: "DataSphere", logo: "https://placehold.co/140x70/F8FAFC/111827?text=DataSphere" },
  { name: "SecureNet", logo: "https://placehold.co/140x70/F8FAFC/111827?text=SecureNet" },
];

const logoSet = [...clientLogos, ...clientLogos, ...clientLogos];

const premiumStats = [
  {
    number: "500+",
    label: "Enterprise Clients",
    icon: Globe2,
  },
  {
    number: "15+",
    label: "Years Excellence",
    icon: Award,
  },
  {
    number: "98%",
    label: "Retention Rate",
    icon: TrendingUp,
  },
  {
    number: "24/7",
    label: "Strategic Support",
    icon: ShieldCheck,
  },
];

export function ClientLogos() {
  return (
    <section className="relative overflow-hidden bg-white py-20 text-gray-900">
      {/* Premium subtle background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.06),transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(139,92,246,0.05),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">
            Trusted By Industry Leaders
          </p>

          <h2 className="text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
            Supporting Enterprise and Growth-Stage Technology Teams
          </h2>

          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        </motion.div>

        {/* Logo Marquee */}
        <div className="relative mt-16 overflow-hidden">
          {/* fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />

          <motion.div
            className="flex gap-12"
            animate={{ x: [0, -100 * clientLogos.length] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 32,
                ease: "linear",
              },
            }}
          >
            {logoSet.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="group flex h-24 w-48 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-12 w-auto opacity-60 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Premium Stats */}
        <motion.div
          className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {premiumStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="group relative rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>

                <p className="text-4xl font-bold tracking-tight text-gray-900">
                  {stat.number}
                </p>

                <p className="mt-2 text-sm font-medium text-gray-600">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}