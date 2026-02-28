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
    description: "Custom prescription workflow for eyewear orders with integrated form validation, support for single vision, bifocal, and progressive lenses, RX data capture and order processing, and prescription verification system",
    tags: ["prescription flow", "RX", "eyewear", "checkout", "mobile"]
  },
  {
    title: "Application Integration",
    description: "Rebuilt Boost AI Core filter app for product listing page, optimised search bar, Swym wishlist integration using API, Klaviyo newsletter API integration",
    tags: ["API", "integration", "product listing", "search", "wishlist", "application integration", "newsletter"]
  },
  {
    title: "Virtual Try-on",
    description: "AR-powered virtual try-on experience for customers",
    tags: ["virtual try-on", "AR", "face scan"]
  },
  {
    title: "Customise Your Flask",
    description: "Interactive product customization tool",
    tags: ["customize", "bottle", "cap", "boot", "engraved"]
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
  {
    id: 8,
    src: "/gallery/klaviyo-signup.jpg",
    alt: "Klaviyo Signup Integration",
    featureIndex: 1,
    tags: ["application integration", "API", "integration", "newsletter", "klaviyo"]
  },
  {
    id: 9,
    src: "/gallery/swym-wishlist.jpg",
    alt: "Swym Wishlist Integration",
    featureIndex: 1,
    tags: ["application integration", "API", "integration", "wishlist"]
  },
  {
    id: 10,
    src: "/gallery/opt-search-bar.jpg",
    alt: "Optimised Search Bar",
    featureIndex: 1,
    tags: ["application integration", "API", "integration", "search"]
  },
  {
    id: 11,
    src: "/gallery/product-listing.jpg",
    alt: "Optimised Product Listing",
    featureIndex: 1,
    tags: ["application integration", "API", "integration", "product listing"]
  },
  {
    id: 12,
    src: "/gallery/swym-wishlist-added.jpg",
    alt: "Swym Wishlist Added",
    featureIndex: 1,
    tags: ["application integration", "API", "integration", "wishlist"]
  },
  {
    id: 13,
    src: "/gallery/vto-spot.png",
    alt: "Virtual Try-on Spot",
    featureIndex: 2,
    tags: ["virtual try-on", "AR", "face scan"]
  },
  {
    id: 14,
    src: "/gallery/vto-sample.mov",
    alt: "Virtual Try-on Spot",
    featureIndex: 2,
    tags: ["virtual try-on", "AR", "face scan"]
  },
  {
    id: 15,
    src: "/gallery/vto-feature.mov",
    alt: "Virtual Try-on Sample",
    featureIndex: 2,
    tags: ["virtual try-on", "AR", "face scan"]
  },
  {
    id: 16,
    src: "/gallery/flask-add.jpg",
    alt: "Flask Added to Cart",
    featureIndex: 3,
    tags: ["Sunnies Flask", "Added to bag", "flask", "customize"]
  },
  {
    id: 17,
    src: "/gallery/flask-boot.jpg",
    alt: "Flask Boot",
    featureIndex: 3,
    tags: ["Sunnies Flask", "boot", "flask", "customize"]
  },
  {
    id: 18,
    src: "/gallery/flask-build.jpg",
    alt: "Flask Bottle",
    featureIndex: 3,
    tags: ["Sunnies Flask", "bottle", "flask", "customize"]
  },
  {
    id: 19,
    src: "/gallery/flask-cap.jpg",
    alt: "Flask Cap",
    featureIndex: 3,
    tags: ["Sunnies Flask", "cap", "flask", "customize"]
  },
  {
    id: 20,
    src: "/gallery/flask-engrave.jpg",
    alt: "Flask Engraved",
    featureIndex: 3,
    tags: ["Sunnies Flask", "engraved", "flask", "customize"]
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
            Senior Developer | 200+ Projects Delivered | One of the largest eyewear brands in the Philippines with 60+ physical stores and a powerful ecommerce platform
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
