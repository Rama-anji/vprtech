import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";

// Simplified imports for Server Component compatibility
import { AnimatedStats } from "@/components/common/AnimatedStats";
import { CTASection } from "@/components/common/CTASection";
import { ClientLogos } from "@/components/common/ClientLogos";
import { Testimonials } from "@/components/common/Testimonials";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TechnologyStack } from "@/components/sections/TechnologyStack";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { BlogInsights } from "@/components/sections/BlogInsights";
import { FAQSection } from "@/components/sections/FAQSection";
import { SuccessMetrics } from "@/components/sections/SuccessMetrics";
import { RecruitmentHighlights } from "@/components/sections/RecruitmentHighlights";

export const metadata: Metadata = {
  title: "VPR Tech | Premium IT Consulting, Staffing & Digital Solutions",
  description:
    "VPR Tech helps enterprises transform with scalable IT solutions, specialist staffing, AI, cloud, DevOps, and data-driven innovation. Trusted by Fortune 500 companies.",
  openGraph: {
    title: "VPR Tech | Premium IT Consulting, Staffing & Digital Solutions",
    description:
      "VPR Tech helps enterprises transform with scalable IT solutions, specialist staffing, AI, cloud, DevOps, and data-driven innovation.",
    url: "https://vprtech.com",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      {/* Critical above-the-fold content - loads immediately */}
      <HeroSection />
      
      {/* Priority sections - load next */}
      <ClientLogos />
      <SuccessMetrics />
      
      {/* Secondary sections - lazy loaded */}
      <ServicesGrid background="white" />
      <ProcessSection background="light" />
      <WhyChooseUs />
      <TechnologyStack background="white" />
      
      {/* Tertiary sections - lazy loaded last */}
      <RecruitmentHighlights />
      <IndustriesGrid background="light" />
      <CaseStudies background="white" />
      <Testimonials />
      <FAQSection />
      <CTASection />
    </>
  );
}
