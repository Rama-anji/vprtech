import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

import { ClientLogos } from "@/components/common/ClientLogos";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Testimonials } from "@/components/common/Testimonials";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { ServicesHero } from "@/components/sections/ServicesHero";
import { industries } from "@/data/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "VPR Tech supports healthcare, banking and finance, construction, retail, manufacturing, and IT services teams with consulting and staffing solutions.",
};

export default function IndustriesPage() {
  return (
    <>
      <ServicesHero
        badge="Industries"
        title="Domain-aware technology delivery for demanding industries"
        description="We bring staffing depth and consulting clarity to teams operating in regulated, operationally complex, and growth-focused markets."
        ctaText="Explore Our Solutions"
        ctaLink="/contact"
        backgroundVariant="dark"
      />
      <IndustriesGrid showHeader={false} background="white" />
      <section className="bg-[#F8FAFC] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader
            eyebrow="Use Cases"
            title="Industry-specific programs with practical execution paths"
            description="Each engagement is shaped around the operating realities, compliance needs, and team structure of the industry."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <article key={industry.name} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <h2 className="text-xl font-medium text-[#0F172A]">{industry.name}</h2>
                <ul className="mt-5 grid gap-3">
                  {industry.useCases.map((useCase) => (
                    <li key={useCase} className="flex gap-3 text-sm leading-6 text-slate-600">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-600" />
                      {useCase}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      <ClientLogos />
    </>
  );
}
