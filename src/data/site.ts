import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Factory,
  Globe2,
  Handshake,
  HeartPulse,
  Landmark,
  Layers3,
  LineChart,
  MapPin,
  Network,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";

export const brand = {
  gradient: "linear-gradient(90deg, #6A5ACD, #3B82F6, #22C55E, #FACC15, #F97316)",
  dark: "#0A1628",
  light: "#F8FAFC",
  primaryText: "#0F172A",
  secondaryText: "#64748B",
};

export const siteData = {
  company: "VPR Tech",
  description: "Global IT consulting, staffing, and digital solutions company",
  url: "https://vprtech.com",
  email: "info@vprtech.com",
  phone: "+1 (888) 470-8711",
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  overview: string;
  features: string[];
  benefits: string[];
  technologies: string[];
  image: string;
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Client Services", href: "/client-services" },
  { label: "Job Seekers", href: "/job-seekers" },
  { label: "Contact", href: "/contact" },
];

export const services: Service[] = [
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    summary: "Intelligent AI solutions for enterprise automation and decision-making.",
    category: "AI",
    overview:
      "VPR Tech delivers applied AI solutions including machine learning models, natural language processing, and intelligent automation that drive business value and operational efficiency.",
    features: ["Machine learning models", "NLP solutions", "Intelligent automation", "Predictive analytics", "AI strategy"],
    benefits: ["Automated decision-making", "Enhanced productivity", "Data-driven insights", "Competitive advantage"],
    technologies: ["OpenAI", "Python", "TensorFlow", "PyTorch", "LangChain", "Azure AI"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    summary: "Comprehensive security solutions to protect enterprise assets and data.",
    category: "Security",
    overview:
      "We provide end-to-end cybersecurity services including threat assessment, security architecture, compliance, and managed security operations to safeguard your business.",
    features: ["Threat assessment", "Security architecture", "Compliance frameworks", "Managed SOC", "Incident response"],
    benefits: ["Risk mitigation", "Regulatory compliance", "Business continuity", "Peace of mind"],
    technologies: ["SIEM", "Firewall", "Zero Trust", "SOC", "NIST", "ISO 27001"],
    image: "https://images.unsplash.com/photo-1563206799619-3c6c0b2a5f1a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "it-architecture",
    title: "IT Architecture",
    summary: "Strategic technology architecture for scalable enterprise solutions.",
    category: "Architecture",
    overview:
      "VPR Tech designs and implements robust IT architecture that aligns with business objectives, ensuring scalability, performance, and future-ready technology foundations.",
    features: ["Enterprise architecture", "Solution design", "Technology roadmap", "Performance optimization", "Integration strategy"],
    benefits: ["Strategic alignment", "Improved scalability", "Reduced complexity", "Future-ready systems"],
    technologies: ["TOGAF", "ArchiMate", "AWS", "Azure", "Microservices", "API Management"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "it-services",
    title: "IT Services",
    summary: "Managed IT services and infrastructure support for enterprises.",
    category: "Services",
    overview:
      "Comprehensive managed IT services including infrastructure monitoring, support, maintenance, and optimization to keep your technology operations running smoothly.",
    features: ["Infrastructure management", "24/7 monitoring", "Help desk support", "System maintenance", "Performance tuning"],
    benefits: ["Reduced downtime", "Cost optimization", "Proactive support", "Focus on business"],
    technologies: ["Windows Server", "Linux", "VMware", "Azure", "AWS", "Monitoring Tools"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary: "Data-driven digital marketing solutions for brand growth and engagement.",
    category: "Marketing",
    overview:
      "Strategic digital marketing services including SEO, content marketing, social media, and analytics to drive brand awareness and customer acquisition.",
    features: ["SEO optimization", "Content strategy", "Social media marketing", "Analytics reporting", "Paid advertising"],
    benefits: ["Increased visibility", "Lead generation", "Brand growth", "Measurable ROI"],
    technologies: ["Google Ads", "Analytics", "SEMrush", "HubSpot", "WordPress", "Social Platforms"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "it-staffing-augmentation",
    title: "IT Staffing Augmentation",
    summary: "Vetted IT professionals to extend your team's capabilities.",
    category: "Staffing",
    overview:
      "VPR Tech provides experienced IT professionals on-demand to help you scale your team quickly with the right talent for your technology projects.",
    features: ["Pre-vetted candidates", "Rapid deployment", "Skill matching", "Flexible engagement", "Ongoing support"],
    benefits: ["Faster hiring", "Reduced risk", "Scalable teams", "Specialized expertise"],
    technologies: ["Full Stack", "DevOps", "Cloud", "Data Engineering", "QA", "Security"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  },
];

export const stats = [
  { value: 10, suffix: "+", label: "Years of advisory depth" },
  { value: 48, suffix: "h", label: "Shortlist turnaround" },
  { value: 24, suffix: "/7", label: "Global delivery coverage" },
  { value: 6, suffix: "", label: "Industries served" },
];

export const whyChooseUs = [
  {
    title: "Enterprise delivery discipline",
    description: "Senior-led teams align technology work with business outcomes, timelines, and measurable adoption.",
    icon: ShieldCheck,
  },
  {
    title: "Talent at speed",
    description: "Contract, contract-to-hire, and full-time staffing models built for high-growth technology teams.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Modern technical breadth",
    description: "AI, cloud, DevOps, data, and application engineering expertise delivered through one accountable partner.",
    icon: Cpu,
  },
  {
    title: "Flexible engagement models",
    description: "Scale from a single specialist to dedicated delivery pods without losing governance or quality.",
    icon: Network,
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description: "Clarify goals, skills gaps, technical landscape, delivery constraints, and success metrics.",
  },
  {
    step: "02",
    title: "Design",
    description: "Shape the staffing plan, architecture, roadmap, governance model, and delivery cadence.",
  },
  {
    step: "03",
    title: "Deliver",
    description: "Deploy specialists or delivery teams with transparent reporting and practical delivery rituals.",
  },
  {
    step: "04",
    title: "Optimize",
    description: "Improve quality, velocity, cost, and team composition as priorities and workloads evolve.",
  },
];

export const technologies = [
  { name: "AWS", icon: Cloud },
  { name: "Azure", icon: Cloud },
  { name: "Google Cloud", icon: Globe2 },
  { name: "React", icon: Code2 },
  { name: "Next.js", icon: Code2 },
  { name: "Node.js", icon: Workflow },
  { name: "Python", icon: Cpu },
  { name: "Snowflake", icon: Database },
  { name: "Power BI", icon: BarChart3 },
  { name: "Kubernetes", icon: Layers3 },
  { name: "Terraform", icon: Network },
  { name: "Security", icon: ShieldCheck },
];

export const industries = [
  {
    name: "Healthcare",
    summary: "Secure platforms, interoperability, patient experience, and privacy-first analytics.",
    icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    useCases: ["Care coordination portals", "HIPAA-aware analytics", "Automation for care operations"],
  },
  {
    name: "Banking & Finance",
    summary: "Compliance-aware modernization, fraud analytics, cloud controls, and secure delivery.",
    icon: Landmark,
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
    useCases: ["Risk dashboards", "Cloud governance", "Secure product engineering"],
  },
  {
    name: "Construction",
    summary: "Project visibility, field operations, procurement workflows, and real-time reporting.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    useCases: ["Field reporting", "Project cost intelligence", "Workflow automation"],
  },
  {
    name: "Retail",
    summary: "Commerce platforms, personalization, customer data, and resilient digital operations.",
    icon: ShoppingBag,
    image: "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80",
    useCases: ["Omnichannel commerce", "Customer analytics", "Inventory visibility"],
  },
  {
    name: "Manufacturing",
    summary: "Industrial data, automation, asset intelligence, and supply-chain resilience.",
    icon: Factory,
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80",
    useCases: ["Production analytics", "Asset monitoring", "Supply-chain reporting"],
  },
  {
    name: "IT Services",
    summary: "Specialist staffing, managed teams, platform engineering, and delivery acceleration.",
    icon: Code2,
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    useCases: ["Delivery pods", "Platform engineering", "Recruiting acceleration"],
  },
];

export const caseStudies = [
  {
    industry: "Healthcare",
    title: "Reducing operational friction for a care network",
    problem: "Fragmented reporting slowed leaders and increased manual reconciliation.",
    solution: "VPR Tech built a governed analytics layer and staffed a delivery pod for ongoing enhancements.",
    result: "Executive reporting cycles moved from days to hours with stronger data confidence.",
  },
  {
    industry: "Financial Services",
    title: "Modernizing cloud delivery with stronger controls",
    problem: "Release delays and inconsistent environments created delivery risk.",
    solution: "We implemented CI/CD, infrastructure as code, and a cloud governance operating model.",
    result: "Deployment reliability improved while engineering teams shipped with clearer guardrails.",
  },
  {
    industry: "Retail",
    title: "Scaling digital engineering capacity",
    problem: "A product roadmap outpaced internal recruiting capacity.",
    solution: "VPR Tech provided vetted full-stack engineers and technical delivery oversight.",
    result: "The client expanded delivery velocity without adding long-term hiring overhead.",
  },
];

export const testimonials = [
  {
    name: "John Smith",
    role: "CTO",
    company: "Enterprise SaaS Client",
    content: "VPR Tech delivered outstanding solutions and brought the right specialists into our roadmap at exactly the right time.",
  },
  {
    name: "Priya Raman",
    role: "VP Technology",
    company: "Healthcare Network",
    content: "Their team balanced architecture, delivery, and staffing with a level of clarity that made execution feel controlled.",
  },
  {
    name: "Michael Lee",
    role: "Director of Engineering",
    company: "Financial Services Firm",
    content: "VPR Tech helped us scale DevOps and data engineering capacity without compromising governance or quality.",
  },
];

export const clients = ["ClientOne", "ClientTwo", "ClientThree", "Northstar", "Meridian", "CloudAxis", "ForgeWorks", "NovaCore"];

export const engagementModels = [
  {
    title: "Staff augmentation",
    description: "Add vetted specialists to your team for targeted gaps, urgent workstreams, or temporary capacity.",
    icon: UsersRound,
  },
  {
    title: "Dedicated development team",
    description: "Build a consistent team aligned to your backlog, delivery rituals, and technical standards.",
    icon: Code2,
  },
  {
    title: "Managed project delivery",
    description: "Delegate a defined outcome with VPR Tech responsible for planning, execution, and reporting.",
    icon: CheckCircle2,
  },
  {
    title: "Contract-to-hire",
    description: "Evaluate technical talent in real delivery contexts before making long-term hiring decisions.",
    icon: Handshake,
  },
];

export const jobListings = [
  {
    title: "Senior Full Stack Engineer",
    location: "Remote / United States",
    type: "Contract",
    summary: "Build cloud-native applications with React, Node.js, APIs, and modern deployment practices.",
  },
  {
    title: "Cloud DevOps Engineer",
    location: "Hybrid / Dallas, TX",
    type: "Full-time",
    summary: "Own CI/CD, Kubernetes operations, Terraform automation, and observability for client platforms.",
  },
  {
    title: "Data Engineer",
    location: "Remote / Canada",
    type: "Contract-to-hire",
    summary: "Create reliable pipelines, warehouse models, and analytics-ready datasets for enterprise teams.",
  },
];

export const coreValues = [
  { title: "Clarity", description: "Simple operating rhythms, transparent communication, and direct accountability.", icon: Sparkles },
  { title: "Craft", description: "Thoughtful architecture, disciplined delivery, and high-quality technical talent.", icon: Code2 },
  { title: "Trust", description: "Security-minded decisions and staffing partnerships built for long-term confidence.", icon: ShieldCheck },
  { title: "Momentum", description: "Practical execution that helps teams move without unnecessary ceremony.", icon: LineChart },
];

export const timeline = [
  { year: "2016", title: "Consulting foundation", description: "Launched with a focus on enterprise IT advisory and technical staffing." },
  { year: "2019", title: "Cloud and DevOps expansion", description: "Added dedicated practices for platform engineering, migration, and automation." },
  { year: "2022", title: "Data and AI delivery", description: "Expanded into analytics platforms, intelligent automation, and applied AI workflows." },
  { year: "2026", title: "Integrated talent and delivery", description: "Unified consulting, staffing, and managed delivery for enterprise clients." },
];

export const leaders = [
  {
    name: "Anika Rao",
    role: "Managing Partner",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Marcus Reed",
    role: "VP, Client Delivery",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Elena Park",
    role: "Director, Talent Solutions",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];

export const locations = [
  { city: "Washington", region: "DC", country: "USA", focus: "Client advisory", icon: MapPin },
  { city: "Dallas", region: "Texas", country: "USA", focus: "Staffing operations", icon: MapPin },
  { city: "Hyderabad", region: "Telangana", country: "India", focus: "Delivery center", icon: MapPin },
];

export const contactEmail = siteData.email;
