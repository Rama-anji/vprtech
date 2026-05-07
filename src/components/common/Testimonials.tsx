"use client";

import { Quote, Star, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { testimonials } from "@/data/site";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="gradient-hero section-padding text-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Client Success Stories"
            title="Trusted by Leaders Who Demand Excellence"
            description="Enterprise partners choose VPR Tech when they need a technology partner that delivers results, not just promises."
            inverse
          />
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="mt-16 relative">
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="premium-card-dark p-8 md:p-12"
              >
                <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
                  {/* Content */}
                  <div className="space-y-6">
                    {/* Quote Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <Quote className="w-12 h-12 text-blue-300" />
                    </motion.div>

                    {/* Testimonial Content */}
                    <blockquote className="text-xl md:text-2xl leading-relaxed text-gray-100 font-light">
                      "{testimonials[currentIndex].content}"
                    </blockquote>

                    {/* Rating */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
                        />
                      ))}
                    </div>

                    {/* Client Info */}
                    <div className="pt-6 border-t border-white/20">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center">
                          <span className="text-xl font-bold text-white">
                            {testimonials[currentIndex].name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-white">
                            {testimonials[currentIndex].name}
                          </h4>
                          <p className="text-gray-300">
                            {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Video/Image Placeholder */}
                  <div className="hidden md:block">
                    <div className="relative w-64 h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-white/20">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.button
                          className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Play className="w-8 h-8 text-white ml-1" />
                        </motion.button>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-sm text-white/80 text-center">Video Testimonial</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Previous Button */}
            <motion.button
              onClick={goToPrevious}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-colors border border-white/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-white'
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              onClick={goToNext}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-colors border border-white/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </motion.button>
          </div>

          {/* Auto-play Toggle */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {isAutoPlaying ? 'Pause' : 'Play'} Auto-slide
            </button>
          </div>
        </div>

        {/* Testimonial Stats */}
        <motion.div
          className="mt-16 grid gap-6 md:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { number: "500+", label: "Client Reviews", icon: Quote },
            { number: "4.9/5", label: "Average Rating", icon: Star },
            { number: "95%", label: "Would Recommend", icon: Quote },
            { number: "24h", label: "Response Time", icon: Quote },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
                <Icon className="w-6 h-6 text-blue-300 mx-auto mb-3" />
                <h4 className="text-2xl font-bold text-white mb-1">{stat.number}</h4>
                <p className="text-sm text-gray-300 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
