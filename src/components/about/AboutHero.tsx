"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Stat {
  value: string;
  label: string;
}

interface AboutHeroProps {
  badge?: string;
  title: string;
  description: string;
  ctaText?: string;
  backgroundImage?: string;
  stats?: Stat[];
}

export function AboutHero({
  badge = "About VPR Tech",
  title,
  description,
  ctaText = "Explore Our Expertise",
  backgroundImage = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  stats = [
    { value: "750+", label: "Elite Consultants" },
    { value: "50+", label: "Countries Served" },
    { value: "15+", label: "Years Experience" },
  ],
}: AboutHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-20 md:py-24">
       {/* Background */}
       <div className="absolute inset-0">
         {/* Background Image */}
         <div
           className="absolute inset-0 bg-cover bg-center opacity-[0.32]"
           style={{
             backgroundImage: `url('${backgroundImage}')`,
           }}
         />

         {/* Dark Premium Overlay */}
         <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/75 via-[#050816]/60 to-[#050816]/70" />

         {/* Glow Effects */}
         <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-3xl" />
         <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

         {/* Grid Texture */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />
       </div>

       {/* Content */}
       <div className="section-container relative z-10">
         <div className="max-w-6xl">
           {/* Premium Badge */}
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="mb-8"
           >
             <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 backdrop-blur-xl">
               {badge}
             </span>
           </motion.div>

           {/* Heading */}
           <motion.h1
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl font-bold leading-tight tracking-[-0.04em] text-white"
           >
             {title}
           </motion.h1>

           {/* Description */}
           <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl"
           >
             {description}
           </motion.p>

           {/* CTA + Stats */}
           <motion.div
             initial={{ opacity: 0, y: 25 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.3 }}
             className="mt-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
           >
             {/* CTA Button */}
             <button className="group inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-slate-900 shadow-[0_10px_30px_rgba(255,255,255,0.12)] transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_40px_rgba(255,255,255,0.18)]">
               {ctaText}
               <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
             </button>

             {/* Stats */}
             <div className="flex flex-wrap gap-5">
               {stats.map((stat, index) => (
                 <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 backdrop-blur-xl">
                   <h3 className="text-3xl font-bold text-cyan-300">{stat.value}</h3>
                   <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                 </div>
               ))}
             </div>
           </motion.div>
         </div>
       </div>
     </section>
   );
 }