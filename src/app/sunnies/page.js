"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaCode, FaCheckCircle } from "react-icons/fa";
import { SiShopify, SiTailwindcss } from "react-icons/si";
import { FaJs, FaHtml5 } from "react-icons/fa";
import GallerySnippet from "@/components/GallerySnippet";

const features = [
  {
    title: "Prescription Flow",
    description: "Custom prescription workflow for eyewear orders",
    details: [
      "Integrated prescription form with validation",
      "Support for single vision, bifocal, and progressive lenses",
      "RX data capture and order processing",
      "Prescription verification system"
    ],
    tags: ["prescription flow", "RX", "eyewear", "checkout", "mobile"]
  },
  {
    title: "Application Integration",
    description: "Third-party API integrations for fulfillment systems",
    details: [
      "Inventory management system integration",
      "Order sync with fulfillment centers",
      "Shipping provider APIs (FedEx, UPS, USPS)",
      "Real-time stock updates"
    ],
    tags: ["API", "integration", "inventory", "shipping"]
  },
  {
    title: "Virtual Try-on",
    description: "AR-powered virtual try-on experience for customers",
    details: [
      "Face scanning technology",
      "Real-time lens simulation",
      "Multiple frametry-on capability",
      "Social media sharing integration"
    ],
    tags: ["AR", "virtual", "try-on", "face scan"]
  },
  {
    title: "Customise Your Flask",
    description: "Interactive product customization tool",
    details: [
      "Real-time preview rendering",
      "Custom engraving options",
      "Color and material selection",
      "Price calculator integration"
    ],
    tags: ["customize", "preview", "engraving", "product"]
  },
  {
    title: "International Revamp",
    description: "Multi-country store expansion and localization",
    details: [
      "Multi-currency support (PHP, USD, AUD, SGD)",
      "Localized content and translations",
      "Region-specific product catalogs",
      "International shipping calculations"
    ],
    tags: ["international", "multi-currency", "localization", "global"]
  }
];

// Gallery images for each feature
const galleryImages = [
  {
    id: 1,
    src: "/gallery/1. Select your vision type.jpg",
    alt: "Prescription Flow - Vision Type Selection",
    featureIndex: 0,
    tags: ["prescription flow",]
  },
  {
    id: 2,
    src: "/gallery/3. Single Vision - Sun + Screen - Past Rx 3.jpg",
    alt: "Single Vision - Sun + Screen - Past Rx",
    featureIndex: 0,
    tags: ["prescription flow",]
  },
  {
    id: 3,
    src: "/gallery/2. Non-Prescription - Tints Rx.jpg",
    alt: "Non-Prescription - Tints Rx",
    featureIndex: 0,
    tags: ["prescription flow", "RX", "eyewear"]
  },
  {
    id: 4,
    src: "/gallery/4. Success.jpg",
    alt: "Add to Cart Success",
    featureIndex: 0,
    tags: ["prescription flow", "checkout"]
  },
  {
    id: 5,
    src: "/gallery/2. Single Vision - Select your lens upgrade - Tints Rx.jpg",
    alt: "Mobile - Single Vision - Select your lens upgrade - Tints Rx",
    featureIndex: 0,
    tags: ["prescription flow", "mobile"]
  },
  {
    id: 6,
    src: "/gallery/2. Single Vision - Tints Rx - Light - Onyx.jpg",
    alt: "Mobile - Single Vision - Tints Rx - Light - Onyx",
    featureIndex: 0,
    tags: ["prescription flow", "mobile"]
  },
  {
    id: 7,
    src: "/gallery/2. Single Vision - Tints Rx.jpg",
    alt: "Mobile - Single Vision - Tints Rx",
    featureIndex: 0,
    tags: ["prescription flow", "mobile"]
  },

  // {
  //   id: 4,
  //   src: "/showcase/sunniesstudiosmobile.jpg",
  //   alt: "Sunnies Studios Mobile",
  //   featureIndex: 4,
  //   tags: ["international", "multi-currency", "localization", "global", "mobile"]
  // }
];

export default function SunniesPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  const handleFeatureClick = (idx) => {
    setActiveFeature(idx);
  };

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
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#6D90B1]/20 text-[#6D90B1] border border-[#6D90B1]/30">
              Shopify Plus Development
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/showcase/sunniesstudios.jpg"
          alt="Sunnies Studios"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
        
        <div className="relative z-10 text-center px-4">
          {/* <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 p-4 shadow-2xl">
            <Image
              src="/logos/sunnies-studios.png"
              alt="Sunnies Studios Logo"
              width={80}
              height={80}
              className="object-contain"
            />
          </div> */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Sunnies Studios
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            The largest eyewear brand in the Philippines with 60+ stores nationwide
          </p>
          
          {/* Tech Stack */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <SiShopify />
              <span>Shopify Plus</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <FaJs />
              <span>JavaScript</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <FaHtml5 />
              <span>Vanilla CSS</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white/90 border border-white/10">
              <FaCode />
              <span>Shopify API</span>
            </div>
          </div>

          <a
            href="https://sunniesstudios.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-8 px-8 py-3 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:bg-white/90 hover:gap-4"
          >
            <span>View Live Site</span>
            <FaExternalLinkAlt className="text-sm" />
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Key Features Developed
        </h2>
        <p className="text-white/50 text-center mb-16 max-w-2xl mx-auto">
          A comprehensive breakdown of the major features built for Sunnies Studios
        </p>

        {/* Feature Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature, idx) => (
            <button
              key={feature.title}
              onClick={() => handleFeatureClick(idx)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeFeature === idx
                  ? 'bg-[#6D90B1] text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              {feature.title}
            </button>
          ))}
        </div>

        {/* Active Feature Details */}
        <div className="bg-nav-gradient border border-[#454545] rounded-2xl p-8 md:p-12">
          <div className="flex items-start gap-4 mb-8">
            <div className="w-12 h-12 bg-[#6D90B1]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FaCheckCircle className="text-[#6D90B1] text-xl" />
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
                <span className="text-[#6D90B1] mt-1">•</span>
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
        accentColor="#6D90B1"
      />

      {/* Stats Section */}
      <div className="bg-[#6D90B1]/10 border-y border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">60+</div>
              <div className="text-white/50">Store Locations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">5+</div>
              <div className="text-white/50">Major Features</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">Global</div>
              <div className="text-white/50">Multi-country</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">Shopify Plus</div>
              <div className="text-white/50">Enterprise Platform</div>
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
