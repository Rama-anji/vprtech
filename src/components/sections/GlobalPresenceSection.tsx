import { MapPin } from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { locations } from "@/data/site";

export function GlobalPresenceSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Global Presence"
          title="Local access with global delivery"
          description="Strategic offices and delivery presence across the United States, Canada, and India."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {locations.map((location) => (
            <article
              key={`${location.city}-${location.country}`}
              className="rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-black text-blue-700">
                  {location.code}
                </span>
                <MapPin className="size-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-black text-[#0a1628]">{location.city}</h3>
              <p className="mt-1 text-sm font-semibold text-gray-500">
                {location.region}, {location.country}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">{location.address}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
