"use client";

import {
  CheckCircle,
  Clock,
  Users,
  Code,
  Rocket,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import { processSteps } from "@/data/site";

const stepIcons = {
  Discovery: Clock,
  Planning: Users,
  Development: Code,
  Deployment: Rocket,
};

export function ProcessSection({
  background = "white",
}: {
  background?: "white" | "light";
}) {
  return (
    <section
      className={`${
        background === "light"
          ? "bg-gradient-to-br from-slate-200 via-blue-50/20 to-slate-200"
          : "bg-white"
      } section-padding relative overflow-hidden`}
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-1/2 h-96 bg-gradient-to-b from-blue-100/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-96 bg-gradient-to-t from-indigo-100/30 to-transparent" />
      </div>

      <div className="section-container relative z-10">
        {/* Premium Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 mb-6 shadow-sm">
            <Sparkles className="w-4 h-4" />
            Our Process
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900 leading-tight mb-5">
            From Strategy To
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Successful Execution
            </span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Our enterprise-grade delivery framework ensures clarity,
            collaboration, and measurable outcomes at every stage.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-indigo-500 to-violet-500 rounded-full md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-14">
            {processSteps.map((step, index) => {
              const Icon =
                stepIcons[step.title as keyof typeof stepIcons] ||
                CheckCircle;

              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{
                    opacity: 0,
                    x: isEven ? -40 : 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    !isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Icon Circle */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-20">
                    <div className="relative flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 shadow-xl border-4 border-white">
                      <Icon className="w-6 h-6 md:w-8 md:h-8 text-white" />

                      {/* Step Number */}
                      <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-bold flex items-center justify-center shadow-sm">
                        {index + 1}
                      </span>
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-20 md:ml-0 md:w-[46%] ${
                      isEven
                        ? "md:pr-16 md:mr-auto"
                        : "md:pl-16 md:ml-auto"
                    }`}
                  >
                    <div className="group relative bg-white rounded-3xl border border-gray-200 shadow-lg hover:shadow-2xl hover:border-blue-300 p-8 transition-all duration-500 overflow-hidden">
                      {/* Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Top Accent */}
                      <div className="absolute top-0 left-6 right-6 h-1.5 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500" />

                      <div className="relative z-10">
                        {/* Title */}
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                          {step.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-700 leading-relaxed mb-6">
                          {step.description}
                        </p>

                        {/* Activities */}
                        <div className="space-y-3 mb-6">
                          <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
                            Key Activities
                          </h4>

                          <ul className="space-y-2">
                            {getStepActivities(step.title).map(
                              (activity, activityIndex) => (
                                <li
                                  key={activityIndex}
                                  className="flex items-center gap-3 text-sm text-gray-700"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                  {activity}
                                </li>
                              )
                            )}
                          </ul>
                        </div>

                        {/* Duration */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600 group-hover:border-blue-200 group-hover:bg-blue-50 transition-all duration-300">
                          <Clock className="w-4 h-4 text-blue-600" />
                          {getStepDuration(step.title)}
                        </div>
                      </div>

                      {/* Corner Glow */}
                      <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

       
      </div>
    </section>
  );
}

/* Helper Functions */

function getStepActivities(stepTitle: string): string[] {
  const activities: Record<string, string[]> = {
    Discovery: [
      "Requirements gathering",
      "Stakeholder interviews",
      "Technical assessment",
      "Risk analysis",
    ],
    Planning: [
      "Architecture design",
      "Resource allocation",
      "Timeline creation",
      "Milestone definition",
    ],
    Development: [
      "Agile sprint execution",
      "Code reviews",
      "Integration testing",
      "Performance optimization",
    ],
    Deployment: [
      "Production setup",
      "QA validation",
      "User onboarding",
      "Launch support",
    ],
  };

  return activities[stepTitle] || ["Custom workflow based on project"];
}

function getStepDuration(stepTitle: string): string {
  const durations: Record<string, string> = {
    Discovery: "1–2 Weeks",
    Planning: "1–2 Weeks",
    Development: "4–12 Weeks",
    Deployment: "1–2 Weeks",
  };

  return durations[stepTitle] || "Project Based";
}