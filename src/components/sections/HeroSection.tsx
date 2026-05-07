"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code,
  Globe,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

const premiumMetrics = [
  { icon: Users, value: "750+", label: "Elite consultants", color: "from-cyan-300 to-blue-400" },
  { icon: Globe, value: "50+", label: "Countries served", color: "from-violet-300 to-fuchsia-400" },
  { icon: Award, value: "15+", label: "Years of delivery", color: "from-amber-300 to-orange-400" },
  { icon: TrendingUp, value: "98%", label: "Client success", color: "from-emerald-300 to-teal-400" },
];

const deliveryPillars = [
  "AI-powered transformation strategy",
  "Cloud, DevOps, and platform engineering",
  "Specialist staffing and team augmentation",
  "Enterprise support with measurable SLAs",
];

const industryLeaders = [
  { name: "Microsoft", category: "Technology", logo: "M", color: "from-blue-500 to-cyan-400" },
  { name: "Amazon", category: "Cloud", logo: "A", color: "from-amber-400 to-orange-500" },
  { name: "Google", category: "AI", logo: "G", color: "from-rose-400 to-blue-500" },
  { name: "IBM", category: "Enterprise", logo: "IBM", color: "from-sky-500 to-indigo-500" },
  { name: "Oracle", category: "Data", logo: "O", color: "from-red-500 to-orange-500" },
  { name: "SAP", category: "ERP", logo: "SAP", color: "from-cyan-400 to-blue-600" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.22),transparent_30%),radial-gradient(circle_at_82%_12%,rgba(168,85,247,0.18),transparent_28%),linear-gradient(135deg,#020617_0%,#0f172a_48%,#111827_100%)]" />
        <div className="absolute left-1/2 top-0 h-px w-[80rem] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
        <motion.div
          aria-hidden="true"
          className="absolute -right-20 top-32 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
          animate={{ x: [0, 24, 0], y: [0, -18, 0], opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-6 py-20 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 shadow-2xl shadow-cyan-950/30 backdrop-blur"
          >
            <span className="inline-flex items-center gap-1 text-amber-300">
              {[...Array(5)].map((_, index) => (
                <Star key={index} className="size-3 fill-current" aria-hidden="true" />
              ))}
            </span>
            Fortune 500 trusted delivery partner
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8">
            <h1 className="text-3xl font-black leading-[1.05] text-white sm:text-4xl lg:text-5xl">
              Enterprise IT consulting and staffing built for high-velocity growth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
              VPRTech helps ambitious organizations modernize platforms, scale elite engineering teams,
              and turn complex technology programs into measurable business outcomes.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 grid gap-3 sm:grid-cols-2">
            {deliveryPillars.map((pillar) => (
              <div
                key={pillar}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-slate-100 backdrop-blur"
              >
                <CheckCircle2 className="size-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>{pillar}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition duration-300 hover:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Start a Transformation
              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition duration-300 hover:border-cyan-200 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Explore Services
              <Sparkles className="size-5" aria-hidden="true" />
            </Link>
          </motion.div>

        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-white/5 to-violet-500/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-lg border border-white/15 bg-white/[0.075] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-cyan-200">Delivery Command Center</p>
                <h2 className="mt-1 text-2xl font-black text-white">Scale with confidence</h2>
              </div>
              <div className="rounded-lg border border-emerald-300/30 bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-200">
                Live Ready
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {premiumMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className="rounded-lg border border-white/10 bg-slate-950/45 p-4"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className={`mb-4 inline-flex rounded-lg bg-gradient-to-br ${metric.color} p-2`}>
                    <metric.icon className="size-5 text-slate-950" aria-hidden="true" />
                  </div>
                  <p className="text-3xl font-black text-white">{metric.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{metric.label}</p>
                  <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${78 + index * 5}%` }}
                      transition={{ duration: 0.9, delay: 0.3 + index * 0.08 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-white/10 bg-slate-950/50 p-5">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-cyan-300/15 p-3">
                  <Shield className="size-6 text-cyan-200" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Enterprise-grade governance</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Security-first delivery with audit-ready processes, role-aligned teams, and clear executive reporting.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((id) => (
                    <Image
                      key={id}
                      src={`/expert-${id}.jpg`}
                      alt=""
                      width={36}
                      height={36}
                      className="size-9 rounded-full border-2 border-slate-950 object-cover"
                      sizes="36px"
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-300">500+ vetted technology specialists</span>
              </div>
            </div>

            </div>
        </motion.div>
      </div>
    </section>
  );
}
