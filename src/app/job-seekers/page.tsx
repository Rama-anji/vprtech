import type { Metadata } from "next";
import { BriefcaseBusiness, CheckCircle2, FileUp, HeartHandshake, ShieldCheck } from "lucide-react";

import { CTASection } from "@/components/common/CTASection";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ServicesHero } from "@/components/sections/ServicesHero";
import { jobListings } from "@/data/site";

export const metadata: Metadata = {
  title: "Job Seekers",
  description:
    "Explore VPR Tech technology roles, upload your resume, learn about employee benefits, and review H1B filing support information.",
};

const benefits = [
  "Competitive compensation",
  "Remote and hybrid opportunities",
  "Career guidance from staffing specialists",
  "Access to enterprise client projects",
  "Training and upskilling support",
  "Transparent placement communication",
];

export default function JobSeekersPage() {
  return (
    <>
      <ServicesHero
        badge="Job Seekers"
        title="Build your next technology career move with VPR Tech"
        description="Explore consulting, contract, contract-to-hire, and full-time technology opportunities with teams that value expertise and momentum."
        ctaText="Explore Opportunities"
        ctaLink="/contact"
        backgroundVariant="dark"
      />
{/* ================= OPEN ROLES ================= */}
<section className="relative overflow-hidden bg-white py-20 md:py-20">

  {/* Background Glow */}
  <div className="absolute inset-0">
    <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-cyan-100/30 blur-3xl" />
  </div>

  <div className="relative z-10 mx-auto max-w-7xl px-4">

    <SectionHeader
      eyebrow="Browse Jobs"
      title="Open Roles Across Modern Technology Teams"
      description="Explore opportunities across engineering, cloud, DevOps, AI, data, and enterprise delivery teams."
    />

    <div className="mt-20 grid gap-8 lg:grid-cols-3">

      {jobListings.map((job, index) => (
        <article
          key={job.title}
          className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_15px_50px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_30px_80px_rgba(37,99,235,0.12)]"
        >

          {/* Hover Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-transparent to-cyan-50/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Number */}
          <div className="absolute right-6 top-4 text-5xl font-bold tracking-[-0.05em] text-slate-100">
            0{index + 1}
          </div>

          {/* Icon */}
          <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 shadow-[0_20px_40px_rgba(37,99,235,0.22)] transition-transform duration-500 group-hover:scale-110">
            <BriefcaseBusiness className="size-7 text-white" />
          </div>

          {/* Content */}
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-slate-900">
              {job.title}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
                {job.location}
              </span>

              <span className="rounded-full bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-600">
                {job.type}
              </span>
            </div>

            <p className="mt-6 text-base leading-8 text-slate-600">
              {job.summary}
            </p>
          </div>

          {/* Bottom Accent */}
          <div className="relative mt-8 h-1.5 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-28" />
        </article>
      ))}
    </div>
  </div>
</section>

{/* ================= RESUME UPLOAD ================= */}
<section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white py-20 md:py-20">

  <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2 items-stretch">

    {/* LEFT SIDE */}
    <div className="relative overflow-hidden rounded-[36px] bg-[#050816] p-8 md:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.18)] flex flex-col justify-between">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.10]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-[#050816]/92 via-[#050816]/85 to-blue-950/70" />

      <div className="relative z-10">

        <div className="mb-4 flex h-18 w-18 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-500 to-cyan-500 shadow-[0_20px_40px_rgba(37,99,235,0.25)]">
          <FileUp className="size-8 text-white" />
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
          Upload Resume
        </p>

        <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] text-white">
          Share Your Profile With Our Recruiting Team
        </h2>

        <p className="mt-4 text-lg leading-relaxed text-slate-300">
          Submit your experience, preferred technologies, and target role
          details so our recruiting specialists can connect you with
          relevant client opportunities.
        </p>

        <p className="mt-4 text-base leading-relaxed text-slate-400">
          We support placements across enterprise engineering,
          cloud modernization, DevOps, AI, cybersecurity,
          and digital transformation initiatives.
        </p>
      </div>

      {/* Stats */}
      <div className="relative z-10 mt-10 grid gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
          <h3 className="text-3xl font-bold text-cyan-300">500+</h3>
          <p className="mt-1 text-sm text-slate-400">
            Active Opportunities
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
          <h3 className="text-3xl font-bold text-cyan-300">48h</h3>
          <p className="mt-1 text-sm text-slate-400">
            Average Response
          </p>
        </div>

      </div>
    </div>

    {/* RIGHT FORM */}
    <form className="rounded-[36px] border border-slate-200 bg-white p-8 md:p-10 shadow-[0_15px_50px_rgba(15,23,42,0.05)]">

      <div className="grid gap-6 sm:grid-cols-2">

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Full Name
          <input
            className="rounded-2xl border border-slate-200 px-5 py-4 text-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            placeholder="Your name"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Email
          <input
            type="email"
            className="rounded-2xl border border-slate-200 px-5 py-4 text-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            placeholder="you@example.com"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Target Role
          <input
            className="rounded-2xl border border-slate-200 px-5 py-4 text-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            placeholder="Cloud DevOps Engineer"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Resume
          <input
            type="file"
            className="rounded-2xl border border-dashed border-slate-300 px-5 py-4 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-medium file:text-blue-700"
          />
        </label>
      </div>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-700">
        Notes
        <textarea
          className="min-h-[180px] rounded-2xl border border-slate-200 px-5 py-4 text-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          placeholder="Tell us about your skills, preferred technologies, location, and availability."
        />
      </label>

      <button
        type="button"
        className="mt-4 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-[0_15px_35px_rgba(37,99,235,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_rgba(37,99,235,0.30)]"
      >
        Submit Resume
      </button>
    </form>
  </div>
</section>

{/* ================= BENEFITS + H1B ================= */}
<section className="bg-white py-20 md:py-20">

  <div className="mx-auto max-w-7xl px-4">

    <SectionHeader
      eyebrow="Employee Benefits"
      title="Support Throughout The Candidate Journey"
      description="Designed to help professionals grow, transition, and succeed across modern enterprise environments."
    />

    <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_0.9fr]">

      {/* Benefits */}
      <div className="grid gap-5 sm:grid-cols-2">

        {benefits.map((benefit, index) => (
          <div
            key={benefit}
            className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-7 shadow-[0_10px_40px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_25px_70px_rgba(37,99,235,0.10)]"
          >

            <div className="absolute right-5 top-4 text-4xl font-bold tracking-[-0.04em] text-slate-100">
              0{index + 1}
            </div>

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-[0_15px_35px_rgba(37,99,235,0.22)]">
              <HeartHandshake className="size-6 text-white" />
            </div>

            <p className="text-base font-semibold leading-8 text-slate-700">
              {benefit}
            </p>

            <div className="mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-24" />
          </div>
        ))}
      </div>

      {/* H1B Card */}
      <article className="relative overflow-hidden rounded-[36px] bg-[#050816] p-8 md:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.18)]">

        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative z-10">

          <div className="mb-4 flex h-18 w-18 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-500 to-cyan-500 shadow-[0_20px_40px_rgba(37,99,235,0.25)]">
            <ShieldCheck className="size-8 text-white" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-white">
            H1B Filing Support
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            VPR Tech supports eligible technology professionals with H1B filing guidance as part of applicable employment and client placement processes.
          </p>

          <div className="mt-4 flex gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">

            <CheckCircle2 className="mt-1 size-5 shrink-0 text-cyan-300" />

            <p className="text-sm leading-7 text-slate-300">
              Candidates should consult qualified immigration counsel
              for legal advice specific to their situation.
            </p>
          </div>
        </div>
      </article>

    </div>
  </div>
</section>
      <CTASection title="Ready for your next role?" description="Share your profile with VPR Tech and let our recruiting team match your skills with active technology opportunities." />
    </>
  );
}
