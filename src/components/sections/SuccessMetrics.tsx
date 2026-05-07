"use client";

import {
  TrendingUp,
  Award,
  Users,
  Sparkles,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const metrics = [
  {
    icon: TrendingUp,
    value: 98,
    suffix: "%",
    label: "Client Success Rate",
    description: "Projects delivered on time and within budget",
    gradient: "from-emerald-500 to-teal-500",
    accent: "bg-emerald-500",
  },
  {
    icon: Users,
    value: 750,
    suffix: "+",
    label: "Elite Consultants",
    description: "Vetted specialists across advanced technology stacks",
    gradient: "from-blue-500 to-cyan-500",
    accent: "bg-blue-500",
  },
  {
    icon: Award,
    value: 15,
    suffix: "+",
    label: "Years Experience",
    description: "Enterprise transformation expertise since 2016",
    gradient: "from-amber-500 to-orange-500",
    accent: "bg-amber-500",
  },
];

function Counter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 1800;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;

        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function SuccessMetrics() {
  return (
    <section className="relative bg-gradient-to-br from-slate-200 via-blue-50 to-slate-200 section-padding overflow-hidden">
      {/* Light Decorative Background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 mb-6 shadow-sm">
            <Sparkles className="w-4 h-4" />
            Proven Results
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
            Performance That
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
              Builds Trust
            </span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            Measurable business outcomes powered by strategic execution,
            elite talent, and enterprise-grade delivery excellence.
          </p>
        </motion.div>

        {/* Horizontal Premium Layout */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-indigo-300 to-cyan-200" />

          <div className="grid gap-14 lg:grid-cols-3">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center">
                    {/* Icon Circle */}
                    <div
                      className={`relative z-10 flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${metric.gradient} shadow-xl border-4 border-white mb-8`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Counter */}
                    <div className="text-4xl md:text-4xl font-black text-gray-900 mb-3 tracking-tight">
                      <Counter
                        value={metric.value}
                        suffix={metric.suffix}
                      />
                    </div>

                    {/* Accent Line */}
                    <div
                      className={`w-16 h-1 rounded-full ${metric.accent} mb-5`}
                    />

                    {/* Label */}
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                      {metric.label}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed max-w-sm">
                      {metric.description}
                    </p>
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