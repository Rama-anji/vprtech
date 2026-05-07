import type { Metadata } from "next";
import { coreValues, leaders, locations, timeline } from "@/data/site";
import { AboutHero } from "@/components/about/AboutHero";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CTASection } from "@/components/common/CTASection";

export const metadata: Metadata = {
  title: "About VPR Tech | Enterprise IT Consulting & Staffing",
  description: "Learn about VPR Tech's mission, values, leadership team, and global presence in IT consulting and staffing. 15+ years of enterprise delivery excellence.",
  openGraph: {
    title: "About VPR Tech | Enterprise IT Consulting & Staffing",
    description: "Learn about VPR Tech's mission, values, leadership team, and global presence in IT consulting and staffing.",
    url: "https://vprtech.com/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero
        badge="About VPR Tech"
        title="Your Trusted Partner For Technology-Led Growth"
        description="VPR Tech empowers enterprises with elite engineering teams, scalable digital solutions, and strategic technology consulting designed for long-term growth and measurable business impact."
        ctaText="Explore Our Expertise"
      />
      
{/* Company Overview */}
<section className="bg-white py-24 md:py-32">
  <div className="section-container">
    
    <div className="grid gap-10 lg:grid-cols-2 items-stretch">
      
      {/* LEFT SIDE */}
      <div className="relative overflow-hidden rounded-[32px] bg-[#050816] p-10 lg:p-14 flex flex-col justify-between min-h-full">
        
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.18]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#050816]/90 via-[#050816]/80 to-blue-900/70" />

        <div className="relative z-10">
          
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Company Overview
          </p>

          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-[-0.04em] text-white">
            Enterprise Delivery Shaped Around People, Platforms, and Outcomes
          </h2>

 <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-300">
  We combine elite IT consulting, strategic staffing,
  project management, and digital delivery so organizations
  can accelerate critical initiatives with confidence,
  speed, and measurable impact.
</p>

<p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
  Our teams partner closely with enterprises to modernize
  infrastructure, optimize engineering workflows, and deliver
  scalable digital platforms aligned with long-term business
  goals and operational excellence.
</p>

<p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
  With expertise across cloud, AI, DevOps, cybersecurity,
  and enterprise applications, VPR Tech enables businesses
  to scale faster, reduce delivery risk, and stay ahead in
  rapidly evolving digital markets.
</p>
        </div>

        {/* Bottom Stats */}
        <div className="relative z-10 mt-12 grid gap-5 sm:grid-cols-3">
          
          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-cyan-300">750+</h3>
            <p className="mt-1 text-sm text-slate-400">
              Consultants
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-cyan-300">50+</h3>
            <p className="mt-1 text-sm text-slate-400">
              Countries
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-cyan-300">15+</h3>
            <p className="mt-1 text-sm text-slate-400">
              Years
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col gap-6 h-full">
        
        <div className="premium-card flex-1 rounded-[28px] border border-slate-200 p-8 shadow-[0_10px_40px_rgba(15,23,42,0.05)]">
          <div className="mb-5 h-1.5 w-20 rounded-full bg-blue-500" />

          <h3 className="text-2xl font-bold text-slate-900">
            Comprehensive Solutions
          </h3>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            From cloud modernization to AI-enabled automation,
            our teams support organizations across the full
            technology spectrum with scalable digital solutions.
          </p>
        </div>

        <div className="premium-card flex-1 rounded-[28px] border border-slate-200 p-8 shadow-[0_10px_40px_rgba(15,23,42,0.05)]">
          <div className="mb-5 h-1.5 w-20 rounded-full bg-purple-500" />

          <h3 className="text-2xl font-bold text-slate-900">
            Elite Talent Network
          </h3>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Access 750+ vetted specialists across cloud,
            DevOps, data, AI, cybersecurity, and enterprise
            application engineering domains.
          </p>
        </div>

        <div className="premium-card flex-1 rounded-[28px] border border-slate-200 p-8 shadow-[0_10px_40px_rgba(15,23,42,0.05)]">
          <div className="mb-5 h-1.5 w-20 rounded-full bg-emerald-500" />

          <h3 className="text-2xl font-bold text-slate-900">
            Proven Enterprise Delivery
          </h3>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            15+ years of delivering measurable outcomes
            for Fortune 500 enterprises and fast-growing
            technology organizations worldwide.
          </p>
        </div>

      </div>
    </div>
  </div>
</section>


{/* Mission & Vision */}
<section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-100 to-white py-24 md:py-20">

  {/* Background Effects */}
  <div className="absolute inset-0">
    <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-indigo-100/40 blur-3xl" />
  </div>

  <div className="section-container relative z-10">

    {/* Header */}
    <SectionHeader
      eyebrow="Our Purpose"
      title="Mission & Vision That Drive Excellence"
      description="Guiding principles that shape every partnership, delivery strategy, and transformation journey."
    />

    {/* Cards */}
    <div className="mt-20 grid gap-10 lg:grid-cols-2">

      {/* Mission Card */}
      <div className="group relative overflow-hidden rounded-[40px] border border-slate-200 bg-white p-10 lg:p-14 text-center shadow-[0_15px_50px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(37,99,235,0.12)]">

        {/* Background Shape */}
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-100/60 transition-all duration-500 group-hover:scale-110" />

        {/* Center Icon */}
        <div className="relative mx-auto mb-10 flex h-28 w-28 items-center justify-center rounded-[32px] bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-500 shadow-[0_25px_50px_rgba(37,99,235,0.28)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
          
          {/* Premium Target Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-14 w-14 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative">
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Our Mission
          </span>

          <h3 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.03em] text-slate-900">
            Empower Organizations Through Modern Technology
          </h3>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            We help enterprises scale confidently through strategic
            consulting, elite engineering talent, and high-impact
            digital delivery services.
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-500">
            Our mission is centered around enabling innovation,
            accelerating transformation, and building sustainable
            long-term business value.
          </p>
        </div>

        {/* Bottom Accent */}
        <div className="mx-auto mt-10 h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
      </div>

      {/* Vision Card */}
      <div className="group relative overflow-hidden rounded-[40px] bg-[#050816] p-10 lg:p-14 text-center shadow-[0_15px_60px_rgba(15,23,42,0.16)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(15,23,42,0.25)]">

        {/* Background Shapes */}
        <div className="absolute right-0 top-0 h-60 w-60 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

        {/* Angular Shape */}
        <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-[120px] bg-gradient-to-bl from-white/5 to-transparent" />

        {/* Center Icon */}
        <div className="relative z-10 mx-auto mb-10 flex h-28 w-28 items-center justify-center rounded-[32px] bg-gradient-to-br from-purple-500 via-pink-500 to-fuchsia-500 shadow-[0_25px_50px_rgba(168,85,247,0.30)] transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3">

          {/* Premium Rocket Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-14 w-14 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 9l-6 6m0 0l-2 5 5-2m-3-3l6-6m3-3c-1.5-1.5-4.5-1.5-6 0l-1 1 6 6 1-1c1.5-1.5 1.5-4.5 0-6z"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-purple-300">
            Our Vision
          </span>

          <h3 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.03em] text-white">
            Redefine Enterprise Transformation At Global Scale
          </h3>

          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Become the strategic technology partner enterprises
            trust to connect innovation, execution, and growth.
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-400">
            We envision a future where businesses move faster,
            innovate smarter, and scale globally through modern
            digital ecosystems and elite delivery models.
          </p>
        </div>

        {/* Bottom Accent */}
        <div className="mx-auto mt-10 h-1.5 w-24 rounded-full bg-gradient-to-r from-pink-500 to-purple-400" />
      </div>

    </div>
  </div>
</section>



      {/* Timeline - Premium */}
      <section className="bg-white section-padding">
        <div className="section-container">
          <SectionHeader
            eyebrow="Our Journey"
            title="A Legacy of Excellence Since 2016"
            description="From advisory foundation to integrated talent and delivery powerhouse."
          />
          
          <div className="mt-16 relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 hidden lg:block" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={item.year} className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="hidden lg:block w-1/2" />
                  <div className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-4 border-white shadow-lg z-10">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <div className="w-full lg:w-1/2 lg:px-8">
                    <div className="premium-card p-8">
                      <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-sm mb-4">
                        {item.year}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - Premium */}
      <section className="gradient-light section-padding">
        <div className="section-container">
          <SectionHeader
            eyebrow="Core Values"
            title="Principles That Keep Delivery Grounded"
            description="Our values guide every decision, interaction, and solution we deliver to our clients."
          />
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mt-16">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="premium-card p-8 text-center group hover:-translate-y-2 transition-transform duration-300">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${
                    index === 0 ? 'from-blue-500 to-cyan-500' :
                    index === 1 ? 'from-purple-500 to-pink-500' :
                    index === 2 ? 'from-emerald-500 to-teal-500' :
                    'from-amber-500 to-orange-500'
                  } flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team - Premium */}
      <section className="bg-white section-padding">
        <div className="section-container">
          <SectionHeader
            eyebrow="Leadership"
            title="Experienced Operators Across Delivery And Talent"
            description="Meet the visionary leaders driving our commitment to excellence and innovation."
          />
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-16">
            {leaders.map((leader, index) => (
              <div key={leader.name} className="premium-card overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="relative h-72 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-300" />
                  <span className="text-2xl font-bold text-slate-400">{leader.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{leader.role}</p>
                  <div className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">
                    <span className="text-sm font-semibold">Connect on LinkedIn</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence - Premium */}
      <section className="gradient-light section-padding">
        <div className="section-container">
          <SectionHeader
            eyebrow="Global Presence"
            title="Strategic Locations for Worldwide Delivery"
            description="Client-facing presence with global delivery support capabilities."
          />
          
          <div className="grid gap-8 md:grid-cols-3 mt-16">
            {locations.map((location, index) => {
              const Icon = location.icon;
              return (
                <div key={location.city} className="premium-card p-8 text-center group hover:-translate-y-2 transition-transform duration-300">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${
                    index === 0 ? 'from-blue-500 to-cyan-500' :
                    index === 1 ? 'from-purple-500 to-pink-500' :
                    'from-emerald-500 to-teal-500'
                  } flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{location.city}</h3>
                  <p className="text-gray-600 font-medium mb-2">{location.region}, {location.country}</p>
                  <p className="text-blue-600 font-semibold">{location.focus}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
