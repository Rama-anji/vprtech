"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TrendingUp, Users, Code, Award } from "lucide-react";

import { stats } from "@/data/site";

const statIcons = [TrendingUp, Users, Code, Award];

export function AnimatedStats() {
  return (
    <section className="bg-white section-padding">
      <div className="section-container">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-600">
            Our Impact
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Numbers That Speak for Themselves
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Delivering measurable results through exceptional technology solutions and dedicated expertise
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = statIcons[index % statIcons.length];
            return (
              <CounterCard 
                key={stat.label} 
                value={stat.value} 
                suffix={stat.suffix} 
                label={stat.label}
                icon={Icon}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CounterCard({ 
  value, 
  suffix, 
  label, 
  icon: Icon,
  index 
}: { 
  value: number; 
  suffix: string; 
  label: string;
  icon: any;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 24, stiffness: 90 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      motionValue.set(value);
    }
  }, [inView, motionValue, value]);

  useEffect(() => {
    return spring.on("change", (latest) => setDisplay(Math.round(latest)));
  }, [spring]);

  return (
    <motion.div
      ref={ref}
      className="premium-card p-8 text-center relative overflow-hidden group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
      
      {/* Icon */}
      <motion.div
        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-6"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      >
        <Icon className="w-8 h-8 text-white" />
      </motion.div>

      {/* Counter */}
      <div className="relative">
        <motion.p 
          className="text-4xl font-bold text-gray-900 mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
        >
          <span className="text-transparent bg-clip-text gradient-primary">
            {display}
          </span>
          {suffix}
        </motion.p>
        
        {/* Label */}
        <motion.p 
          className="text-sm font-medium text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
        >
          {label}
        </motion.p>
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-200 transition-all duration-300" />
    </motion.div>
  );
}
