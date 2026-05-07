import { Mail, MapPin, Send } from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { contactEmail, locations } from "@/data/site";

export function ContactSection() {
  return (
    <section id="contact" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact Us"
          description="Tell us about your goals, hiring needs, or transformation roadmap. We will help you shape the next step."
        />
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
            <form className="grid gap-5" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-xs font-semibold text-gray-600">
                  First Name
                  <input
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    placeholder="John"
                    className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-gray-600">
                  Last Name
                  <input
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    placeholder="Doe"
                    className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-xs font-semibold text-gray-600">
                  Email Address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="john@company.com"
                    className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-gray-600">
                  Company
                  <input
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your Company"
                    className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
              </div>
              <label className="grid gap-1.5 text-xs font-semibold text-gray-600">
                Interest
                <select
                  name="interest"
                  className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>AI & Automation</option>
                  <option>Data & Analytics</option>
                  <option>Cloud Infrastructure</option>
                  <option>Enterprise Security</option>
                  <option>Careers / H1B Filings</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-gray-600">
                Message
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project..."
                  className="resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Send Message
                <Send className="size-4" />
              </button>
            </form>
          </div>

          <div className="grid gap-5">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-2 flex items-center gap-2 font-bold text-[#0a1628]">
                <Mail className="size-5 text-blue-600" />
                Email
              </div>
              <a href={`mailto:${contactEmail}`} className="text-sm font-semibold text-blue-600">
                {contactEmail}
              </a>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-2 font-bold text-[#0a1628]">
                <MapPin className="size-5 text-blue-600" />
                Company Locations
              </div>
              <div className="grid gap-4">
                {locations.map((location) => (
                  <div key={`${location.city}-${location.country}`} className="rounded-xl bg-gray-50 p-4">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="rounded-md bg-blue-600 px-2 py-1 text-[10px] font-black text-white">{location.code}</span>
                      <p className="text-sm font-bold text-gray-800">{location.city}</p>
                    </div>
                    <p className="text-xs text-gray-500">
                      {location.region}, {location.country}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
