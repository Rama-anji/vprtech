"use client";

import { Cloud, Database, Code, Brain, Shield, Server, Globe, Cpu, Zap, Layers } from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeader } from "@/components/common/SectionHeader";

// Categorized technology data
const techCategories = [
  {
    name: "Cloud Platforms",
    icon: Cloud,
    color: "from-blue-500 via-blue-600 to-indigo-600",
    technologies: ["AWS", "Azure", "Google Cloud", "Oracle Cloud", "DigitalOcean"]
  },
  {
    name: "Frontend Development",
    icon: Code,
    color: "from-slate-500 via-slate-600 to-slate-700",
    technologies: ["React", "Next.js", "Vue.js", "Angular", "TypeScript"]
  },
  {
    name: "Backend & APIs",
    icon: Server,
    color: "from-sky-500 via-cyan-600 to-teal-600",
    technologies: ["Node.js", "Python", "Java", ".NET", "GraphQL"]
  },
  {
    name: "Data & Analytics",
    icon: Database,
    color: "from-indigo-500 via-violet-600 to-purple-600",
    technologies: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Snowflake"]
  },
  {
    name: "AI & Machine Learning",
    icon: Brain,
    color: "from-violet-600 via-purple-700 to-fuchsia-700",
    technologies: ["TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "Scikit-learn"]
  },
  {
    name: "DevOps & Infrastructure",
    icon: Shield,
    color: "from-slate-600 via-zinc-700 to-neutral-700",
    technologies: ["Docker", "Kubernetes", "Jenkins", "Terraform", "Ansible"]
  }
];

type TechnologyStackProps = {
  background?: "white" | "light";
};

export function TechnologyStack({ background = "white" }: TechnologyStackProps) {
  return (
    <section className={`${background === "light" ? "gradient-light" : "bg-gradient-to-r from-slate-200 via-blue-50/20 to-slate-200"} section-padding relative overflow-hidden`}>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Technology Expertise"
            title="Modern Platforms Across The Enterprise Stack"
            description="Our consultants and specialists work across cutting-edge cloud, application, data, AI, and automation platforms that power today's enterprise delivery."
          />
        </motion.div>

        {/* Tech Categories Grid - New Layout */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className={`group relative h-full p-6 rounded-3xl border backdrop-blur-sm transition-all duration-500 bg-white/90 border-slate-200 hover:border-slate-300 hover:shadow-xl`}>
                  {/* Gradient border effect */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  {/* Category Header */}
                  <div className="relative">
                    <motion.div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-xl mb-5`}
                      whileHover={{ scale: 1.1, rotate: 3 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">
                        {category.name}
                      </h3>
                      <p className="text-sm mt-1 text-slate-500">
                        Expert-level proficiency
                      </p>
                    </div>
                  </div>

                  {/* Technology Pills - Staggered layout */}
                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {category.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={tech}
                        className="group/badge relative"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: categoryIndex * 0.1 + techIndex * 0.03 }}
                      >
                        <div className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200`}>
                          {tech}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Decorative corner accent */}
                  <div className={`absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-br ${category.color}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

      

        </div>
    </section>
  );
}
