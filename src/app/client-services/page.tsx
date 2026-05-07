import type { Metadata } from "next";
import { CheckCircle2, Code2, Layers3, UsersRound } from "lucide-react";

import { CTASection } from "@/components/common/CTASection";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesHero } from "@/components/sections/ServicesHero";
import { engagementModels } from "@/data/site";

export const metadata: Metadata = {
  title: "Client Services",
  description:
    "VPR Tech provides staff augmentation, programmer hiring, IT project management, engagement models, and enterprise staffing benefits.",
};

const clientServices = [
  {
    title: "Staff Augmentation",
    description: "Add vetted engineers, analysts, architects, and delivery specialists to your team without slowing internal priorities.",
    icon: UsersRound,
  },
  {
    title: "Hire Programmers",
    description: "Hire skilled developers across modern frontend, backend, cloud, data, AI, QA, and mobile engineering stacks.",
    icon: Code2,
  },
  {
    title: "IT Project Management",
    description: "Bring structure to complex initiatives with delivery governance, sprint planning, reporting, and stakeholder alignment.",
    icon: Layers3,
  },
];

const benefits = [
  "Faster access to specialized skills",
  "Flexible contract and full-time hiring paths",
  "Reduced recruiting overhead",
  "Delivery governance from senior consultants",
  "Scalable teams for changing demand",
  "Clear communication and performance reporting",
];

export default function ClientServicesPage() {
  return (
    <>
      <ServicesHero
        badge="Client Services"
        title="Technology staffing and delivery support for ambitious teams"
        description="VPR Tech helps hiring leaders, IT executives, and product organizations scale capability through flexible staffing and managed execution."
        ctaText="Explore Services"
        ctaLink="/contact"
        backgroundVariant="dark"
      />
      
 {/* Services + Engagement Models */}
<section className="relative overflow-hidden bg-white py-20 md:py-20">

  {/* Background Effects */}
  <div className="absolute inset-0">
    <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-cyan-100/30 blur-3xl" />
  </div>

  <div className="relative z-10 mx-auto max-w-7xl px-4">

    {/* ================= SERVICES ================= */}
    <SectionHeader
      eyebrow="Core Services"
      title="Technology Services Built For Modern Enterprises"
      description="From strategic consulting to enterprise delivery, VPR Tech helps organizations scale innovation with speed, expertise, and measurable business outcomes."
    />

    <div className="mt-20 grid gap-8 lg:grid-cols-3">
      {clientServices.map((service, index) => {
        const Icon = service.icon;

        return (
          <article
            key={service.title}
            className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-8 lg:p-10 shadow-[0_10px_40px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_25px_70px_rgba(37,99,235,0.12)]"
          >

            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-transparent to-cyan-50/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Number */}
            <div className="absolute right-8 top-8 text-5xl font-bold tracking-[-0.04em] text-slate-100">
              0{index + 1}
            </div>

            {/* Icon */}
            <div className="relative mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 shadow-[0_20px_40px_rgba(37,99,235,0.25)] transition-transform duration-500 group-hover:scale-110">
              <Icon className="size-7 text-white" />
            </div>

            {/* Content */}
            <div className="relative">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-slate-900">
                {service.title}
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                {service.description}
              </p>
            </div>

            {/* Bottom Line */}
            <div className="relative mt-8 h-1.5 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-28" />
          </article>
        );
      })}
    </div>

{/* ================= ENGAGEMENT MODELS ================= */}
<div className="mt-20">

  <SectionHeader
    eyebrow="Engagement Models"
    title="Flexible Ways To Work With VPR Tech"
    description="Choose the engagement structure that aligns with your delivery priorities, governance needs, and long-term technology strategy."
  />

  {/* Bento Grid Layout */}
  <div className="mt-10 grid gap-6 lg:grid-cols-12 auto-rows-[320px]">

    {engagementModels.map((model, index) => {
      const Icon = model.icon;

      const layouts = [
        "lg:col-span-7",
        "lg:col-span-5",
        "lg:col-span-5",
        "lg:col-span-7",
      ];

      const gradients = [
        "from-blue-600 via-cyan-500 to-blue-500",
        "from-violet-600 via-purple-500 to-fuchsia-500",
        "from-cyan-600 via-sky-500 to-blue-500",
        "from-emerald-600 via-teal-500 to-cyan-500",
      ];

      return (
        <article
          key={model.title}
          className={`group relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-8 lg:p-10 shadow-[0_15px_50px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_80px_rgba(37,99,235,0.12)] ${layouts[index]}`}
        >

          {/* Background Glow */}
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-[0.04]`} />
          </div>

          {/* Large Background Number */}
          <div className="absolute right-6 top-4 text-[90px] font-black leading-none tracking-[-0.06em] text-slate-100 transition-all duration-500 group-hover:scale-110">
            0{index + 1}
          </div>

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col justify-between">

            {/* Top */}
            <div>

              {/* Icon */}
              <div className={`mb-4 flex h-18 w-18 items-center justify-center rounded-[24px] bg-gradient-to-br ${gradients[index]} shadow-[0_20px_40px_rgba(37,99,235,0.22)] transition-all duration-500 group-hover:scale-110`}>
                <Icon className="size-8 text-white" />
              </div>

              {/* Title */}
              <h2 className="max-w-md text-3xl font-bold leading-tight tracking-[-0.03em] text-slate-900">
                {model.title}
              </h2>

              {/* Description */}
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
                {model.description}
              </p>
            </div>

            {/* Bottom Accent */}
            <div className="mt-4 flex items-center justify-between">

              <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${gradients[index]} transition-all duration-500 group-hover:w-36`} />

              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Enterprise Model
              </span>
            </div>
          </div>
        </article>
      );
    })}
  </div>
</div>

  </div>
</section>


{/* Benefits Section */}
<section className="relative overflow-hidden bg-white">

  {/* Background Effects */}
  <div className="absolute inset-0">
    <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-cyan-100/30 blur-3xl" />
  </div>

  <div className="relative z-10 mx-auto max-w-7xl py-20 px-10">

    {/* Main Grid */}
    <div className="grid gap-8 lg:grid-cols-2 items-stretch">

      {/* LEFT SIDE */}
      <div className="flex h-full flex-col justify-between overflow-hidden rounded-[36px] border border-slate-200 bg-gradient-to-br from-[#050816] via-slate-900 to-blue-950 p-8 md:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.18)]">

        {/* Background */}
        <div
          className="absolute inset-0 opacity-[0.08] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')",
          }}
        />

        <div className="relative z-10">

          {/* Eyebrow */}
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Benefits
          </p>

          {/* Heading */}
          <h2 className="mt-5 text-4xl font-bold leading-tight tracking-[-0.04em] text-white">
            Scale Teams Without Sacrificing Quality Or Control
          </h2>

          {/* Description */}
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Our staffing and delivery programs are designed for
            organizations that need rapid execution, elite technical
            expertise, and enterprise-grade reliability.
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-400">
            From dedicated engineering teams to specialist consultants,
            VPR Tech helps enterprises scale confidently while maintaining
            governance, speed, and measurable delivery outcomes.
          </p>
        </div>

        {/* Bottom Stats */}
        <div className="relative z-10 mt-10 grid gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-cyan-300">750+</h3>
            <p className="mt-1 text-sm text-slate-400">
              Elite Specialists
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-cyan-300">24/7</h3>
            <p className="mt-1 text-sm text-slate-400">
              Global Delivery
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="grid h-full gap-5 sm:grid-cols-2">

        {benefits.map((benefit, index) => (
          <div
            key={benefit}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] border border-slate-200 bg-white/90 p-7 backdrop-blur-xl shadow-[0_10px_40px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_25px_70px_rgba(37,99,235,0.10)]"
          >

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-transparent to-cyan-50/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Top */}
            <div className="relative">

              {/* Number */}
              <div className="absolute right-0 top-0 text-4xl font-bold tracking-[-0.04em] text-slate-100">
                0{index + 1}
              </div>

              {/* Icon */}
              <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 shadow-[0_15px_35px_rgba(37,99,235,0.22)] transition-transform duration-500 group-hover:scale-110">

                <CheckCircle2 className="size-6 text-white" />
              </div>

              {/* Content */}
              <p className="text-base font-semibold leading-8 text-slate-700">
                {benefit}
              </p>
            </div>

            {/* Bottom Accent */}
            <div className="relative mt-2 h-1.5 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-24" />
          </div>
        ))}
      </div>

    </div>
  </div>
</section>


      <ProcessSection background="light" />
      <CTASection
        title="Need technology talent or delivery capacity?"
        description="Tell us what you need to build, staff, or stabilize. We will shape a practical engagement model around it."
      />
    </>
  );
}
