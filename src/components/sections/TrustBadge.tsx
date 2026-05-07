"use client";

import { Shield, Award, CheckCircle, Lock } from "lucide-react";
import { motion } from "framer-motion";

const trustBadges = [
  {
    icon: Shield,
    label: "Enterprise Security",
    description: "SOC 2 compliant",
  },
  {
    icon: Award,
    label: "Award Winning",
    description: "Industry recognized",
  },
  {
    icon: CheckCircle,
    label: "98% Success Rate",
    description: "On-time delivery",
  },
  {
    icon: Lock,
    label: "Data Privacy",
    description: "GDPR compliant",
  },
];

export function TrustBadge() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
      {trustBadges.map((badge, index) => {
        const Icon = badge.icon;
        return (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex items-center gap-3 text-gray-600"
          >
            <Icon className="w-5 h-5 text-blue-600" />
            <div>
              <span className="font-semibold text-gray-900">{badge.label}</span>
              <span className="mx-2">•</span>
              <span className="text-sm">{badge.description}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
