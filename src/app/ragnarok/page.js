"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaCheckCircle, FaServer, FaCloud, FaTools, FaGlobe } from "react-icons/fa";
import { SiPhp, SiTailwindcss } from "react-icons/si";
import GallerySnippet from "@/components/GallerySnippet";

const features = [
  {
    title: "Game Server",
    description: "Custom C++ server implementation with advanced features",
    icon: <FaServer />,
    details: [
      "Custom rAthena server core",
      "Custom mobs and NPC scripts",
      "Player data management system",
      "Anti-cheat and security measures",
      "Event systems and custom quests"
    ],
    tags: ["server", "C++", "game", "anti-cheat", "NPC"]
  },
  {
    title: "Web Control Panel",
    description: "PHP-based admin panel with full server controls",
    icon: <FaTools />,
    details: [
      "Player account management",
      "Item mall and point system",
      "Server status dashboard",
      "Ban and moderation tools",
      "Log viewer and analytics"
    ],
    tags: ["PHP", "admin", "dashboard", "panel", "management"]
  },
  {
    title: "VPS Management",
    description: "Cloud server deployment and management",
    icon: <FaCloud />,
    details: [
      "Linux server setup and config",
      "Performance optimization",
      "Backup and recovery systems",
      "Network security configuration",
      "24/7 server monitoring"
    ],
    tags: ["VPS", "Linux", "cloud", "security", "monitoring"]
  },
  {
    title: "cPanel Integration",
    description: "Hosting management and domain configuration",
    icon: <FaGlobe />,
    details: [
      "Domain and DNS management",
      "Email server configuration",
      "Database management (MySQL)",
      "SSL certificate installation",
      "File manager and FTP access"
    ],
    tags: ["cPanel", "domain", "SSL", "MySQL", "email"]
  }
];

// Gallery images for ragnarok project
const galleryImages = [
  {
    id: 1,
    src: "/showcase-thumbnail/workstitch.jpg",
    alt: "Remix Ragnarok Online",
    featureIndex: 0,
    tags: ["server", "C++", "game", "anti-cheat", "NPC", "PHP", "admin", "dashboard", "panel", "management", "VPS", "Linux", "cloud", "security", "monitoring", "cPanel", "domain", "SSL", "MySQL", "email"]
  },
  {
    id: 2,
    src: "/showcase/workstitch.png",
    alt: "Web Control Panel",
    featureIndex: 1,
    tags: ["PHP", "admin", "dashboard", "panel", "management"]
  },
  {
    id: 3,
    src: "/showcase/workstitchmobile.png",
    alt: "Mobile Interface",
    featureIndex: 3,
    tags: ["cPanel", "domain", "mobile", "responsive"]
  }
];

export default function RagnarokPage() {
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
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-500/20 text-orange-400 border border-orange-500/30">
              Game Development & Web Panel
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/showcase-thumbnail/workstitch.jpg"
          alt="Remix Ragnarok Online"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
        
        <div className="relative z-10 text-center px-4">
          {/* <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 p-4 shadow-2xl">
            <Image
              src="/logos/rathena.png"
              alt="rAthena Logo"
              width={80}
              height={80}
              className="object-contain"
            />
          </div> */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Remix Ragnarok Online
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            A custom private server for the classic MMORPG with full web-based administration
          </p>
          
          {/* Tech Stack */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <span className="text-orange-400">C++</span>
              <span>Server</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <SiPhp />
              <span>PHP</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <SiTailwindcss />
              <span>Tailwind CSS</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <FaCloud />
              <span>VPS/cPanel</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Key Components
        </h2>
        <p className="text-white/50 text-center mb-16 max-w-2xl mx-auto">
          Complete end-to-end solution for running a private MMO server
        </p>

        {/* Feature Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature, idx) => (
            <button
              key={feature.title}
              onClick={() => setActiveFeature(idx)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                activeFeature === idx
                  ? 'bg-orange-500 text-white'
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
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FaCheckCircle className="text-orange-400 text-xl" />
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
                <span className="text-orange-400 mt-1">•</span>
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
        accentColor="#f97316"
      />

      {/* Stats Section */}
      <div className="bg-orange-500/10 border-y border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">500K+</div>
              <div className="text-white/50">Registered Players</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">10+</div>
              <div className="text-white/50">Years Running</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">Global</div>
              <div className="text-white/50">Player Base</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">Custom</div>
              <div className="text-white/50">Content</div>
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
