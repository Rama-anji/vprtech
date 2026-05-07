import Link from "next/link";
import { Mail, Phone } from "lucide-react";

import { contactEmail, navLinks, services, siteData } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#07111f] pt-16 pb-8 text-slate-400">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="mb-5 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-[linear-gradient(90deg,#6A5ACD,#3B82F6,#22C55E,#FACC15,#F97316)] text-xs font-semibold text-white">
                VPR
              </span>
              <span className="text-xl font-semibold tracking-tight text-white">{siteData.company}</span>
            </Link>
            <p className="max-w-sm text-sm leading-7">
              {siteData.description}. We help enterprises hire specialized talent, modernize core platforms, and deliver secure digital programs.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Services</h2>
            <ul className="grid gap-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="transition hover:text-cyan-300">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Company</h2>
            <ul className="grid gap-2.5 text-sm">
              {navLinks.slice(1).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-cyan-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Contact</h2>
            <ul className="grid gap-3 text-sm">
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 text-cyan-300" />
                <a href={`mailto:${contactEmail}`} className="transition hover:text-cyan-300">
                  {contactEmail}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 text-cyan-300" />
                <a href={`tel:${siteData.phone}`} className="transition hover:text-cyan-300">
                  {siteData.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {siteData.company}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="transition hover:text-cyan-300">Privacy</a>
            <a href="#" className="transition hover:text-cyan-300">Terms</a>
            <a href="#" className="transition hover:text-cyan-300">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
