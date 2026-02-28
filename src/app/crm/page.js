"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaCheckCircle, FaUsers, FaChartLine, FaPlug, FaCogs } from "react-icons/fa";
import { SiTailwindcss, SiPhp } from "react-icons/si";
import GallerySnippet from "@/components/GallerySnippet";

const features = [
  {
    title: "Lead & Client Management",
    description: "Internal organization system for managing company-client relationships, tracking leads, client communications, and sales pipelines",
    tags: ["lead", "client", "sales", "pipeline", "CRM", "relationship"]
  },
  {
    title: "Employee & Team Management",
    description: "Internal tool for managing team members, assigning clients to employees, tracking performance, and team productivity",
    tags: ["employee", "team", "management", "performance", "organization"]
  },
  {
    title: "Task & Workflow Automation",
    description: "Automate internal workflows including client follow-ups, reminders, task assignments, and notification systems",
    tags: ["automation", "workflow", "task", "reminder", "notification"]
  },
  {
    title: "Email & Template System",
    description: "Built-in email management system with customizable templates for client communications, follow-ups, and announcements",
    tags: ["email", "template", "communication", "automation", "newsletter"]
  }
];

// Gallery images for CRM project
const galleryImages = [
  {
    id: 1,
    src: "/gallery/crm/remix-crm-dash.jpg",
    alt: "CRM Dashboard Overview",
    featureIndex: 0,
    tags: ["CRM", "dashboard", "lead", "client", "relationship", "pipeline"]
  },
  {
    id: 2,
    src: "/gallery/crm/remix-crm-dark.jpg",
    alt: "CRM Dark Mode Dashboard",
    featureIndex: 0,
    tags: ["CRM", "dashboard", "dark mode", "lead", "client", "relationship"]
  },
  {
    id: 3,
    src: "/gallery/crm/remix-crm-client.jpg",
    alt: "Client Management Module",
    featureIndex: 0,
    tags: ["lead", "client", "relationship", "CRM", "pipeline"]
  },
  {
    id: 4,
    src: "/gallery/crm/remix-crm-employee.jpg",
    alt: "Employee Management",
    featureIndex: 1,
    tags: ["employee", "team", "management", "performance", "organization"]
  },
  {
    id: 5,
    src: "/gallery/crm/remix-crm-employee-preview.jpg",
    alt: "Employee Performance Preview",
    featureIndex: 1,
    tags: ["employee", "team", "performance", "metrics", "organization"]
  },
  {
    id: 6,
    src: "/gallery/crm/remix-crm-notes.jpg",
    alt: "Notes & Activity Tracking",
    featureIndex: 2,
    tags: ["automation", "workflow", "task", "notes", "tracking"]
  },
  {
    id: 7,
    src: "/gallery/crm/remix-crm-reminder.jpg",
    alt: "Reminder & Notification System",
    featureIndex: 2,
    tags: ["automation", "workflow", "task", "reminder", "notification"]
  },
  {
    id: 8,
    src: "/gallery/crm/remix-crm-template-email.jpg",
    alt: "Email Template Builder",
    featureIndex: 3,
    tags: ["email", "template", "communication", "automation", "newsletter"]
  },
  {
    id: 9,
    src: "/gallery/crm/remix-crm-mail-system.jpg",
    alt: "Email Management System",
    featureIndex: 3,
    tags: ["email", "template", "communication", "automation", "newsletter"]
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
          src="/gallery/crm/remix-crm-dash.jpg"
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
          <a
            href="https://remix-crm-eta.vercel.app/"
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
        accentColor="#22c55e"
      />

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
