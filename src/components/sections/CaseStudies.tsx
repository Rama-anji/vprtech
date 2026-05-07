"use client";

import { ArrowRight, TrendingUp, Users, Clock, Award } from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeader } from "@/components/common/SectionHeader";
import { caseStudies } from "@/data/site";

type CaseStudiesProps = {
  background?: "white" | "light";
};

export function CaseStudies({ background = "white" }: CaseStudiesProps) {
  return (
    <section className={`${background === "light" ? "gradient-light" : "bg-white"} py-20`}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Success Stories"
            title="Real Results, Real Impact"
            description="Discover how VPR Tech has helped leading enterprises transform their technology landscape and achieve measurable business outcomes."
          />
        </motion.div>

        {/* Horizontal Cards Container */}
        <div className="mt-16 overflow-x-auto pb-4">
          <div className="flex gap-8 min-w-max px-4 md:px-0">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                className="w-96 flex-shrink-0"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="premium-card h-full p-8 relative overflow-hidden group">
                  {/* Background Gradient on Hover */}
                  <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                  
                  {/* Industry Badge */}
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 border border-blue-200">
                    <Award className="w-3 h-3" />
                    {study.industry}
                  </div>

                  {/* Case Study Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {study.title}
                  </h3>

                  {/* Problem, Solution, Results */}
                  <div className="space-y-6 mb-8">
                    {/* Problem */}
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mt-1">
                        <TrendingUp className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Challenge</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{study.problem}</p>
                      </div>
                    </div>

                    {/* Solution */}
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Solution</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{study.solution}</p>
                      </div>
                    </div>

                    {/* Result */}
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mt-1">
                        <Award className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Impact</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{study.result}</p>
                      </div>
                    </div>
                  </div>

                  {/* Call to Action */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                   
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>1 min read</span>
                    </div>
                  </div>

                  {/* Hover Border Effect */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-200 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Case Study Stats */}
        <motion.div
          className="mt-16 grid gap-6 md:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { number: "50+", label: "Case Studies", icon: Award },
            { number: "85%", label: "Success Rate", icon: TrendingUp },
            { number: "2.5x", label: "ROI Average", icon: Users },
            { number: "24h", label: "Response Time", icon: Clock },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200">
                <Icon className="w-6 h-6 text-blue-600 mx-auto mb-3" />
                <h4 className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</h4>
                <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
        
        </motion.div>
      </div>
    </section>
  );
}
