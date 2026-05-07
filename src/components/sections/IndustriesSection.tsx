import { Banknote, Building2, Factory, HeartPulse, MonitorCog, ShoppingCart } from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { industries } from "@/data/site";

const icons = [MonitorCog, Building2, Banknote, HeartPulse, Factory, ShoppingCart];

export function IndustriesSection() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Industries"
          title="Sectors we serve"
          description="Domain-aware technology delivery for organizations that need practical solutions shaped around real operating constraints."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = icons[index] ?? MonitorCog;
            return (
              <article
                key={industry.name}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl"
              >
                <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="size-7" />
                </div>
                <h3 className="mb-3 text-xl font-black text-[#0a1628]">{industry.name}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{industry.summary}</p>
                <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-cyan-400 transition group-hover:scale-x-100" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
