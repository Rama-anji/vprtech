import { SectionHeader } from "@/components/common/SectionHeader";
import { clients } from "@/data/site";

export function ClientsSection() {
  const marqueeClients = [...clients, ...clients];

  return (
    <section className="bg-[#0a1628] py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Client Network"
          title={`Trusted by ${clients.length}+ companies`}
          description="Enterprise teams, growth-stage companies, and technology-led organizations rely on VPR Tech for scalable delivery."
          inverse
        />
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] py-5">
          <div className="animate-marquee flex min-w-max gap-4 px-4">
            {marqueeClients.map((client, index) => (
              <div
                key={`${client}-${index}`}
                className="flex h-20 w-52 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] px-5 text-center text-sm font-black uppercase tracking-wide text-slate-200"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
