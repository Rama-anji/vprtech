import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LightweightAnimations } from "@/components/common/LightweightAnimations";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/structured-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vprtech.com"),
  title: {
    default: "VPR Tech | IT Consulting, Staffing & Digital Solutions",
    template: "%s | VPR Tech",
  },
  description:
    "VPR Tech is a global IT consulting, staffing, and digital solutions company helping enterprises scale technology teams and modernize operations with AI, cloud, DevOps, and data expertise.",
  keywords: [
    "IT consulting",
    "staffing solutions",
    "cloud services",
    "AI automation",
    "DevOps",
    "data analytics",
    "enterprise technology",
    "digital transformation",
    "software development",
    "technology consulting",
  ],
  authors: [{ name: "VPR Tech" }],
  creator: "VPR Tech",
  publisher: "VPR Tech",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "VPR Tech | IT Consulting, Staffing & Digital Solutions",
    description:
      "Premium IT consulting, staffing, cloud, AI, DevOps, and data solutions for enterprise teams.",
    url: "https://vprtech.com",
    siteName: "VPR Tech",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VPR Tech - Enterprise IT Consulting & Staffing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VPR Tech | IT Consulting, Staffing & Digital Solutions",
    description:
      "Premium IT consulting, staffing, cloud, AI, DevOps, and data solutions for enterprise teams.",
    images: ["/og-image.png"],
    creator: "@vprtech",
  },
  alternates: {
    canonical: "https://vprtech.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        <div className="min-h-screen bg-white font-sans text-slate-900">
          <LightweightAnimations />
          <script
            id="vpr-tech-organization"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateOrganizationSchema()),
            }}
          />
          <script
            id="vpr-tech-website"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateWebSiteSchema()),
            }}
          />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
