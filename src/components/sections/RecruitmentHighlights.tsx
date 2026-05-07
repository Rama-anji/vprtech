"use client";

import {
  Briefcase,
  MapPin,
  ArrowRight,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Globe,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const featuredJobs = [
  {
    title: "Senior Full Stack Engineer",
    location: "Remote / United States",
    type: "Contract",
    tags: ["React", "Node.js", "AWS"],
  },
  {
    title: "Cloud DevOps Engineer",
    location: "Hybrid / Dallas, TX",
    type: "Full-time",
    tags: ["Kubernetes", "Terraform", "CI/CD"],
  },
  {
    title: "Data Engineer",
    location: "Remote / Canada",
    type: "Contract-to-hire",
    tags: ["Snowflake", "Python", "ETL"],
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Elite Network",
    description:
      "Join highly skilled consultants building enterprise-grade solutions.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: Zap,
    title: "Modern Technology",
    description:
      "Work with AI, cloud-native platforms, and scalable architectures.",
    color: "from-cyan-500 to-sky-600",
  },
  {
    icon: TrendingUp,
    title: "Career Acceleration",
    description:
      "Grow faster with mentorship, leadership access, and premium projects.",
    color: "from-violet-500 to-fuchsia-600",
  },
];

export function RecruitmentHighlights() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-20">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-indigo-100/60 blur-3xl" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:70px_70px] opacity-40" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] items-center">
          
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            {/* Top Badge */}
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 shadow-sm">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
                Careers at VPR Tech
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-slate-900 md:text-4xl">
              Build Exceptional
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                {" "}
                Technology Careers
              </span>
            </h2>

            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-slate-600">
              Collaborate with elite engineering teams delivering cloud, AI,
              DevOps, and enterprise transformation solutions for global
              organizations.
            </p>

            {/* Stats */}
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              {[
                { value: "750+", label: "Consultants" },
                { value: "120+", label: "Enterprise Clients" },
                { value: "95%", label: "Success Rate" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.05)]"
                >
                  <h3 className="text-3xl font-bold text-slate-900">
                    {item.value}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="mt-4 space-y-5">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)] transition-all duration-500 hover:border-blue-200 hover:shadow-[0_20px_60px_rgba(37,99,235,0.10)]"
                  >
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${benefit.color} shadow-lg`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                        {benefit.title}
                      </h3>

                      <p className="mt-2 leading-relaxed text-slate-600">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/job-seekers"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 px-8 py-4 font-semibold text-white shadow-[0_15px_40px_rgba(37,99,235,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(37,99,235,0.35)]"
              >
                View Open Positions
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50"
              >
                Submit Resume
              </Link>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
              
              {/* Glow */}
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-100 blur-3xl" />

              {/* Header */}
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
                    Featured Roles
                  </p>

                  <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-slate-900">
                    Open Opportunities
                  </h3>
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-xl">
                  <Briefcase className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Jobs */}
              <div className="relative mt-8 space-y-5">
                {featuredJobs.map((job, index) => (
                  <motion.div
                    key={job.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-3xl border border-slate-200 bg-slate-50/80 p-6 transition-all duration-500 hover:border-blue-200 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                          {job.title}
                        </h4>

                        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4 text-blue-500" />
                            {job.location}
                          </span>

                          <span className="flex items-center gap-1.5">
                            <Globe className="h-4 w-4 text-blue-500" />
                            {job.type}
                          </span>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {job.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                        Hiring
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Link */}
              <div className="mt-8 text-center">
                <Link
                  href="/careers"
                  className="group inline-flex items-center gap-2 font-semibold text-blue-600 transition-colors hover:text-blue-700"
                >
                  View All Open Positions
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}