import Link from "next/link";
import { ArrowRight, Globe2, Rocket, ShieldCheck, Target } from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";

const highlights = [
  { title: "Strategic Consulting", desc: "Technology plans connected to business outcomes.", Icon: Target },
  { title: "Rapid Delivery", desc: "Agile delivery teams built for measurable progress.", Icon: Rocket },
  { title: "Secure by Design", desc: "Security thinking embedded into architecture and delivery.", Icon: ShieldCheck },
  { title: "Global Reach", desc: "North American presence with India delivery depth.", Icon: Globe2 },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-gray-50 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <SectionHeader
            eyebrow="Who We Are"
            title="Your trusted partner in IT innovation"
            description="VPR Tech is a global IT consulting, staffing, and digital solutions company helping organizations modernize platforms, unlock data, automate operations, and secure digital growth."
            align="left"
            className="mb-8"
          />
          <p className="mb-8 text-gray-600 leading-relaxed">
            From AI-powered automation to enterprise security and cloud infrastructure, our teams bring practical engineering discipline to every engagement.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full bg-[#0a1628] px-8 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Learn More
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {highlights.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl"
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                <Icon className="size-6" />
              </div>
              <h3 className="mb-2 font-bold text-[#0a1628]">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
