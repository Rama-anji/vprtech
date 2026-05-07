"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeader } from "@/components/common/SectionHeader";
import { industries } from "@/data/site";

type IndustriesGridProps = {
  showHeader?: boolean;
  background?: "white" | "light";
};

export function IndustriesGrid({ showHeader = true, background = "white" }: IndustriesGridProps) {
  return (
    <section className={`${background === "light" ? "gradient-light" : "bg-white"} section-padding`}>
      <div className="section-container">
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              eyebrow="Industries We Serve"
              title="Industry Expertise Across Complex Operating Environments"
              description="VPR Tech supports technology organizations and business teams where reliability, compliance, talent, and operational excellence are critical."
            />
          </motion.div>
        )}
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={`/industries/${industry.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="group block h-full"
                >
                  <div className="premium-card h-full overflow-hidden">
                    {/* Image Container */}
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={industry.image}
                        alt={`${industry.name} technology consulting and staffing`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                      
                      {/* Floating Icon */}
                      <motion.div
                        className="absolute bottom-5 left-5 flex size-14 items-center justify-center rounded-2xl bg-white shadow-xl group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 5 }}
                      >
                        <Icon className="size-7 text-blue-600" />
                      </motion.div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-7">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                        {industry.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        {industry.summary}
                      </p>
                      
                    
                    </div>
                    
                    {/* Hover Border Effect */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-200 transition-all duration-300 pointer-events-none" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      
      </div>
    </section>
  );
}
