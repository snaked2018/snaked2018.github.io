"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaCheckCircle, FaUsers, FaChartLine, FaPlug, FaCogs } from "react-icons/fa";
import { SiTailwindcss, SiPhp } from "react-icons/si";
import GallerySnippet from "@/components/GallerySnippet";

const features = [
  {
    title: "Lead Management",
    description: "Complete sales funnel tracking",
    icon: <FaUsers />,
    details: [
      "Lead capture and qualification",
      "Sales pipeline visualization",
      "Lead scoring system",
      "Automated lead assignment",
      "Follow-up reminders"
    ],
    tags: ["lead", "sales", "pipeline", "automation", "CRM"]
  },
  {
    title: "Automated Workflows",
    description: "Trigger-based task automation",
    icon: <FaCogs />,
    details: [
      "Visual workflow builder",
      "Trigger conditions setup",
      "Email automation",
      "Task creation triggers",
      "Custom automation rules"
    ],
    tags: ["automation", "workflow", "trigger", "email", "tasks"]
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time business insights",
    icon: <FaChartLine />,
    details: [
      "Custom report builder",
      "KPI tracking",
      "Sales forecasting",
      "Team performance metrics",
      "Exportable reports"
    ],
    tags: ["analytics", "dashboard", "reports", "KPI", "metrics"]
  },
  {
    title: "API Integration",
    description: "Connect with external services",
    icon: <FaPlug />,
    details: [
      "RESTful API endpoints",
      "Webhook support",
      "Third-party app connections",
      "Data sync capabilities",
      "Custom integration development"
    ],
    tags: ["API", "webhook", "integration", "sync", "REST"]
  }
];

// Gallery images for CRM project
const galleryImages = [
  {
    id: 1,
    src: "/showcase-thumbnail/lemonjelly.webp",
    alt: "CRM Dashboard",
    featureIndex: 0,
    tags: ["lead", "sales", "pipeline", "automation", "CRM", "analytics", "dashboard", "reports", "KPI", "metrics", "API", "webhook", "integration", "sync", "REST", "automation", "workflow", "trigger", "email", "tasks"]
  },
  {
    id: 2,
    src: "/showcase/lemonjelly.webp",
    alt: "Lead Management",
    featureIndex: 0,
    tags: ["lead", "sales", "pipeline", "automation", "CRM"]
  },
  {
    id: 3,
    src: "/showcase/lemonjellymobile.png",
    alt: "Mobile Interface",
    featureIndex: 2,
    tags: ["analytics", "dashboard", "mobile", "responsive"]
  }
];

export default function CrmPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "auto";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <div className="sticky top-0 z-30 w-full bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link 
            href="/#webapps" 
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <FaArrowLeft className="text-sm" />
            <span>Back to Projects</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30">
              Full Stack Development
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/showcase-thumbnail/lemonjelly.webp"
          alt="CRM Application"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
        
        <div className="relative z-10 text-center px-4">
          {/* <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 p-4 shadow-2xl">
            <Image
              src="/logos/lemonjelly.png"
              alt="CRM Logo"
              width={80}
              height={80}
              className="object-contain"
            />
          </div> */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Remix CRM
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            A robust Customer Relationship Management system built for scalability and growth
          </p>
          
          {/* Tech Stack */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <SiTailwindcss />
              <span>Tailwind CSS</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <SiPhp />
              <span>PHP</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <FaCogs />
              <span>Firebase</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <FaPlug />
              <span>Material UI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Key Features
        </h2>
        <p className="text-white/50 text-center mb-16 max-w-2xl mx-auto">
          Comprehensive CRM functionality designed to streamline your business operations
        </p>

        {/* Feature Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature, idx) => (
            <button
              key={feature.title}
              onClick={() => setActiveFeature(idx)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                activeFeature === idx
                  ? 'bg-green-500 text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <span className="text-lg">{feature.icon}</span>
              <span>{feature.title}</span>
            </button>
          ))}
        </div>

        {/* Active Feature Details */}
        <div className="bg-nav-gradient border border-[#454545] rounded-2xl p-8 md:p-12">
          <div className="flex items-start gap-4 mb-8">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FaCheckCircle className="text-green-400 text-xl" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {features[activeFeature].title}
              </h3>
              <p className="text-white/60">
                {features[activeFeature].description}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {features[activeFeature].details.map((detail, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/5"
              >
                <span className="text-green-400 mt-1">•</span>
                <span className="text-white/80">{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <GallerySnippet
        title="Project Gallery"
        subtitle="Click on the tags below to highlight related images"
        features={features}
        galleryImages={galleryImages}
        accentColor="#22c55e"
      />

      {/* Stats Section */}
      <div className="bg-green-500/10 border-y border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">10K+</div>
              <div className="text-white/50">Leads Managed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-white/50">Automation Workflows</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-white/50">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">Real-time</div>
              <div className="text-white/50">Analytics</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="py-12 text-center">
        <Link 
          href="/#webapps" 
          className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <FaArrowLeft className="text-sm" />
          <span>Back to All Projects</span>
        </Link>
      </div>
    </div>
  );
}
