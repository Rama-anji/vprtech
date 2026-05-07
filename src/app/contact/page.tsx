"use client";

import { Mail, Phone, MapPin, Clock, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

import { CTASection } from "@/components/common/CTASection";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ServicesHero } from "@/components/sections/ServicesHero";
import { contactEmail, locations, siteData } from "@/data/site";

export default function ContactPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
    budget: "",
    timeline: ""
  });

  const totalSteps = 4;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderFormStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tell us about yourself</h3>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="Acme Corporation"
              />
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">What service are you interested in?</h3>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Service Type *</label>
              <select
                value={formData.service}
                onChange={(e) => handleInputChange("service", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
              >
                <option value="">Select a service</option>
                <option value="consulting">IT Consulting</option>
                <option value="staffing">Staffing Solutions</option>
                <option value="managed-services">Managed Services</option>
                <option value="cloud">Cloud Services</option>
                <option value="ai">AI & Machine Learning</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Range</label>
              <select
                value={formData.budget}
                onChange={(e) => handleInputChange("budget", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
              >
                <option value="">Select budget range</option>
                <option value="25k-50k">$25,000 - $50,000</option>
                <option value="50k-100k">$50,000 - $100,000</option>
                <option value="100k-250k">$100,000 - $250,000</option>
                <option value="250k+">$250,000+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Timeline</label>
              <select
                value={formData.timeline}
                onChange={(e) => handleInputChange("timeline", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
              >
                <option value="">Select timeline</option>
                <option value="asap">ASAP</option>
                <option value="1-3months">1-3 months</option>
                <option value="3-6months">3-6 months</option>
                <option value="6months+">6+ months</option>
              </select>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tell us more about your project</h3>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Project Details *</label>
              <textarea
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                rows={6}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="Please describe your project requirements, challenges, and goals..."
              />
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center space-y-6"
          >
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Almost Done!</h3>
            
            <div className="premium-card p-8 bg-gray-50">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Review Your Information</h4>
              <div className="space-y-3 text-left">
                <div><span className="font-medium">Name:</span> {formData.name}</div>
                <div><span className="font-medium">Email:</span> {formData.email}</div>
                <div><span className="font-medium">Company:</span> {formData.company}</div>
                <div><span className="font-medium">Service:</span> {formData.service}</div>
                <div><span className="font-medium">Budget:</span> {formData.budget}</div>
                <div><span className="font-medium">Timeline:</span> {formData.timeline}</div>
              </div>
            </div>
            
            <p className="text-gray-600">
              Click submit to send your request. Our team will respond within 24 hours.
            </p>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <ServicesHero
        badge="Contact"
        title="Start Your Digital Transformation Journey"
        description="Connect with our experts to discuss how VPR Tech can help accelerate your technology initiatives and drive measurable business outcomes."
        ctaText="Talk to Experts"
        ctaLink="#contact-form"
        backgroundVariant="contact"
      />

      {/* Contact Form Section */}
      <section className="bg-white section-padding" id="contact-form">
        <div className="section-container">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-8">
                <div>
                  <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-600">Contact Information</p>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    Let's Start a Conversation
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    Reach out for consulting, staffing, managed delivery, or career opportunities. Our team is ready to help you achieve your technology goals.
                  </p>
                </div>

                <div className="space-y-4">
                  <motion.a
                    href={`mailto:${contactEmail}`}
                    className="flex items-center gap-4 premium-card p-6 group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-gray-900">Email</div>
                      <div className="text-gray-600">{contactEmail}</div>
                    </div>
                  </motion.a>

                  <motion.a
                    href={`tel:${siteData.phone}`}
                    className="flex items-center gap-4 premium-card p-6 group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-gray-900">Phone</div>
                      <div className="text-gray-600">{siteData.phone}</div>
                    </div>
                  </motion.a>

                  <div className="flex items-center gap-4 premium-card p-6">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-gray-900">Response Time</div>
                      <div className="text-gray-600">Within 24 hours</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Multi-Step Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="premium-card p-8">
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-gray-700">Step {currentStep} of {totalSteps}</span>
                    <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="gradient-primary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Form Content */}
                <div className="min-h-[400px]">
                  {renderFormStep()}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      currentStep === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'btn-secondary'
                    }`}
                  >
                    Previous
                  </button>

                  {currentStep < totalSteps ? (
                    <button
                      onClick={handleNext}
                      className="btn-primary"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        console.log('Form submitted:', formData);
                        alert('Thank you for your submission! We will contact you within 24 hours.');
                      }}
                      className="btn-primary"
                    >
                      Submit Request
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="gradient-light section-padding">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              eyebrow="Global Presence"
              title="Client-Facing Presence With Global Delivery Support"
              description="Strategic locations enabling us to serve enterprise clients worldwide with optimal coverage and expertise."
            />
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-16">
            {locations.map((location, index) => {
              const Icon = location.icon;
              return (
                <motion.div
                  key={location.city}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="premium-card p-8 text-center group">
                    <motion.div
                      className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{location.city}</h3>
                    <p className="text-gray-600 font-medium mb-4">{location.region}, {location.country}</p>
                    <p className="text-gray-600 leading-relaxed">{location.focus}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
