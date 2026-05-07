import type { Metadata } from "next";
import { CTASection } from "@/components/common/CTASection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { AboutHero } from "@/components/about/AboutHero";
import { generateBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Services | VPR Tech - AI, Cloud, DevOps & Data Solutions",
  description: "Explore VPR Tech services across AI and automation, cloud solutions, DevOps, and data analytics for enterprise teams. Comprehensive technology consulting.",
  openGraph: {
    title: "Services | VPR Tech - AI, Cloud, DevOps & Data Solutions",
    description: "Explore VPR Tech services across AI and automation, cloud solutions, DevOps, and data analytics for enterprise teams.",
    url: "https://vprtech.com/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <AboutHero
        badge="Services"
        title="Consulting and delivery services for high-performing technology teams"
        description="From strategy through staffing and execution, VPR Tech helps organizations ship secure, scalable technology programs with the right expertise in place."
        ctaText="Explore Our Services"
      />
      
      <ServicesGrid showHeader={false} background="white" />
      
      <CTASection
        title="Find the right service model for your roadmap"
        description="Talk with VPR Tech about consulting, staffing, managed delivery, or a blended engagement."
      />
    </>
  );
}
