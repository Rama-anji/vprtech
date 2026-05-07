"use client";

import { ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question:
      "What makes VPR Tech different from other IT consulting firms?",
    answer:
      "VPR Tech combines elite technical consulting with specialist staffing under one accountable partner. We bring enterprise delivery discipline, talent-at-speed capabilities, and modern technical breadth across AI, cloud, DevOps, and data—allowing clients to scale from individual specialists to dedicated delivery pods without losing governance or quality.",
  },
  {
    question: "How quickly can you provide technical talent?",
    answer:
      "Our typical shortlist turnaround is 48 hours for most roles. We maintain a vetted network of 750+ elite consultants across multiple time zones, enabling rapid deployment for urgent needs. For contract-to-hire scenarios, we can often have specialists contributing within a week.",
  },
  {
    question: "What engagement models do you offer?",
    answer:
      "We offer flexible engagement models including staff augmentation for targeted gaps, dedicated development teams aligned to your backlog, managed project delivery for defined outcomes, and contract-to-hire for evaluating talent in real delivery contexts before making long-term decisions.",
  },
  {
    question: "Do you work with specific industries?",
    answer:
      "Yes, we specialize in healthcare, banking & finance, construction, retail, manufacturing, and IT services. Our teams bring domain expertise alongside technical capabilities, understanding industry-specific compliance requirements, operational challenges, and competitive pressures.",
  },
  {
    question: "What is your geographic coverage?",
    answer:
      "We have client-facing presence in Washington DC and Dallas, with a delivery center in Hyderabad. This structure enables close client collaboration with global delivery capabilities. We serve clients across 50+ countries with 24/7 delivery coverage.",
  },
  {
    question: "How do you ensure quality and security?",
    answer:
      "We maintain enterprise-grade governance with security-first delivery, audit-ready processes, role-aligned teams, and clear executive reporting. All consultants undergo rigorous vetting including technical assessments, background checks, and reference verification. We follow industry best practices for cloud security, data privacy, and compliance.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white py-20 md:py-20">
      
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-indigo-100 blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:70px_70px] opacity-40" />

      <div className="relative z-10 section-container">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 max-w-4xl text-center"
        >
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700 shadow-sm">
            <Sparkles className="h-4 w-4" />
            Quick Answers
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-slate-900 md:text-4xl">
            Everything You Need
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              To Know About VPR Tech
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
            Explore answers to the most common questions about our consulting,
            staffing, delivery process, and enterprise engagement models.
          </p>
        </motion.div>

        {/* FAQ GRID */}
        <div className="mx-auto grid  max-w-[1600px] gap-6 lg:grid-cols-2 lg:gap-7">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className="h-full"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="group relative h-full w-full overflow-hidden rounded-[30px] border border-blue-100/60 bg-white/90 text-left backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_25px_70px_rgba(37,99,235,0.12)]"
              >
                
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-transparent to-indigo-50/40" />
                </div>

                {/* Question */}
                <div className="relative z-10 flex items-center justify-between px-7 py-6 lg:px-9 lg:py-7">
                  <span className="pr-8 text-[1.15rem] font-bold leading-snug tracking-[-0.02em] text-slate-900 transition-colors duration-300 group-hover:text-blue-700 lg:text-[1.35rem]">
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{
                      rotate: openIndex === index ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="ml-4 shrink-0"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 transition-all duration-300 group-hover:border-blue-200 group-hover:from-blue-100 group-hover:to-indigo-100">
                      <ChevronDown
                        className={`h-5 w-5 transition-colors duration-300 ${
                          openIndex === index
                            ? "text-blue-600"
                            : "text-slate-400 group-hover:text-blue-500"
                        }`}
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Answer */}
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <div className="relative z-10 border-t border-blue-100/40 px-7 pb-7 pt-2 lg:px-9 lg:pb-9">
                        <div className="flex gap-4">
                          
                          {/* Left Accent */}
                          <div className="mt-1 min-h-[60px] w-1 rounded-full bg-gradient-to-b from-blue-500 to-cyan-400" />

                          <p className="text-base leading-relaxed text-slate-600 lg:text-lg">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Hover Border */}
                <div className="absolute inset-0 rounded-[30px] border border-transparent transition-all duration-500 group-hover:border-blue-200/80" />
              </button>
            </motion.div>
          ))}
        </div>

 
      </div>
    </section>
  );
}