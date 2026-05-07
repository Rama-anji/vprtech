import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CTASection } from "@/components/common/CTASection";
import { ServiceDetailContent } from "@/components/service/ServiceDetailContent";
import { services } from "@/data/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.title} | VPR Tech Services`,
    description: service.overview,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <ServiceDetailContent service={service} />
      <CTASection
        title={`Build your ${service.title} roadmap`}
        description="Start with a focused conversation about objectives, skill requirements, delivery options, and measurable outcomes."
      />
    </>
  );
}