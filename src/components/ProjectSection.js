"use client";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";
import siteData from "@/data/siteData.json";

function ProjectLine({ images, reverse = false, onCardClick }) {
  const lineRef = useRef(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    let animationFrameId;
    const direction = reverse ? -1 : 1;
    const speed = 0.5;
    
    let currentPosition = Math.random() * (line.scrollWidth / 2);
    
    function animate() {
      if (!line) return;
      
      const maxScroll = line.scrollWidth / 2;
      
      currentPosition += speed * direction;
      
      if (direction > 0 && currentPosition >= maxScroll) {
        currentPosition = 0;
      } else if (direction < 0 && currentPosition <= 0) {
        currentPosition = maxScroll;
      }
      
      line.scrollLeft = currentPosition;
      
      animationFrameId = requestAnimationFrame(animate);
    }
    
    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [reverse]);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const isTablet = typeof window !== "undefined" && window.innerWidth < 1024;

  // Larger cards for desktop, medium for tablet, small for mobile
  const cardWidth = isMobile ? 140 : isTablet ? 220 : 280;
  const cardHeight = isMobile ? 90 : isTablet ? 140 : 180;

  return (
    <div
      ref={lineRef}
      className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide py-2"
      style={{
        scrollBehavior: "auto",
        WebkitOverflowScrolling: "touch",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {[...images, ...images].map((img, idx) => (
        <div
          key={img.src + idx}
          className="group relative flex-shrink-0 rounded-xl border border-[#454545] bg-nav-gradient shadow-xl overflow-hidden transition-transform duration-300 hover:shadow-2xl"
          style={{ width: cardWidth, height: cardHeight, cursor: "pointer" }}
          onClick={() => onCardClick(img)}
        >
          {/* Main image with blur effect on hover */}
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-50 group-hover:blur-[2px]"
            sizes={`(max-width: 768px) 140px, (max-width: 1024px) 220px, 280px`}
            priority={idx < images.length}
          />
          
          {/* Title overlay that appears on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <div className="absolute inset-0 bg-black/40"></div>
            <h3 className="relative z-20 text-white font-extrabold text-center px-3 py-2 text-xl md:text-2xl lg:text-3xl">
              {img.alt}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const [isMounted, setIsMounted] = useState(false);
  const [viewMode, setViewMode] = useState('desktop');
  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    if (project) {
      setIsMounted(true);
      // Auto-switch to mobile preview on mobile devices
      if (isMobileDevice) {
        setViewMode('mobile');
      }

      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = originalOverflow || "";
        setIsMounted(false);
      };
    }
  }, [project, isMobileDevice]);

  const handleClose = () => {
    document.body.style.overflow = "";
    onClose();
  };

  if (!project) return null;

  const bgColor = project.themeColor || "#000";
  const previewImage = viewMode === 'mobile' && project.mobilePreview 
    ? project.mobilePreview 
    : project.fullpreview;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto"
      style={{ backgroundColor: `${bgColor}` }}
    >
      {/* Header section with shadow */}
      <div className="sticky top-0 z-30 w-full bg-black bg-opacity-60 backdrop-blur-sm shadow-lg shadow-black/30">
        <div className="max-w-[1440px] mx-auto px-4 py-4 flex items-center justify-between">
          <button
            className="text-white text-base font-semibold self-start inline-flex items-center gap-2 py-2 rounded transition cursor-pointer focus:outline-none"
            onClick={handleClose}
          >
            <FaArrowLeft className="text-lg" />
            Back to projects
          </button>
          <Link href="#" onClick={(e) => e.preventDefault()}>
            <div>
              <Image
                src={siteData.business.logo}
                alt={`${siteData.business.name} Logo`}
                width={60}
                height={40}
                className="w-[60px] h-[40px] object-contain"
                priority
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="relative w-full min-h-[100vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
        <Image
          src={project.preview}
          alt={project.title + " Preview"}
          fill
          className={`object-cover opacity-50 ${project.blur ? 'grayscale blur-[10px]' : ''} hover:grayscale-0 hover:blur-0 transition-all duration-500`}
          priority
          style={{ zIndex: 1 }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b opacity-100 z-10"
          style={{
            background: `linear-gradient(to bottom, transparent 70%, ${bgColor})`,
          }}
        ></div>
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-8 flex flex-col bg-transparent">
          {/* Project content remains the same */}
          <h2 className="text-4xl md:text-5xl font-bold text-white my-12 tracking-tight">
            <span className="inline-block relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-white/30">
              {project.title}
            </span>
          </h2>
          
          <p className="text-base text-[#FFF] mb-8 max-w-2xl leading-relaxed">
            {project.summary}
          </p>
          
          <div className="mb-8">
            <h3 className="font-semibold text-white text-lg mb-3 flex items-center">
              <span className="inline-block w-1.5 h-5 bg-white/80 mr-2 rounded-sm"></span>
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.stacks.map((stack, idx) => (
                <span 
                  key={stack + idx} 
                  className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white/90 rounded-md text-sm border border-white/10"
                >
                  {stack}
                </span>
              ))}
            </div>
          </div>
          
          {project.website && (
            <div className="mb-10">
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 border border-white/80 text-white rounded-md font-medium bg-transparent hover:bg-white hover:text-black transition-all duration-300 group"
              >
                <span>View Project</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14"/>
                  <path d="M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          )}
          
          <div className="mt-8 border-b border-white/10"></div>
          
          <div className="flex flex-col items-center justify-center my-10">
            <button 
              onClick={() => window.scrollBy({ top: window.innerHeight * 0.6, behavior: 'smooth' })}
              className="flex flex-col items-center gap-2 transition-opacity hover:opacity-80"
              aria-label="Scroll for more details"
            >
              <span className="text-white/60 text-sm font-medium tracking-wide mb-1">View Preview</span>
              <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center animate-bounce bg-black/30 backdrop-blur-md shadow-lg">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="text-white/80"
                >
                  <path d="M7 13l5 5 5-5"/>
                  <path d="M7 6l5 5 5-5"/>
                </svg>
              </div>
            </button>
            
            {/* View mode toggle */}
            {project.mobilePreview && (
              <div className="mt-8 flex items-center gap-3 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <button 
                  onClick={() => setViewMode('desktop')}
                  className={`px-3 py-1 rounded-md text-sm transition-all ${
                    viewMode === 'desktop' 
                      ? 'bg-white text-black font-medium' 
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Desktop
                </button>
                <button 
                  onClick={() => setViewMode('mobile')}
                  className={`px-3 py-1 rounded-md text-sm transition-all ${
                    viewMode === 'mobile' 
                      ? 'bg-white text-black font-medium' 
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Mobile
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Preview section with dynamic image based on viewMode */}
      <div className="w-full max-w-[1440px] mx-auto px-4 flex justify-center">
        <div className={`${viewMode === 'mobile' ? 'max-w-sm' : 'w-full'}`}>
          <Image
            src={previewImage}
            alt={`${project.title} ${viewMode === 'mobile' ? 'Mobile' : 'Full'} Preview`}
            width={viewMode === 'mobile' ? 375 : 1440}
            height={viewMode === 'mobile' ? 812 : 800}
            className={`h-auto object-contain rounded-lg shadow-lg ${
              viewMode === 'mobile' ? 'rounded-3xl' : ''
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default function ProjectSection() {
  const [modalProject, setModalProject] = useState(null);

  const findProject = (img) => {
    const allProjects = [...siteData.projects.details];
    return allProjects.find((p) => p.src === img.src) || {
      title: img.alt,
      summary: "No details available.",
      stacks: [],
      preview: img.src,
    };
  };

  const handleCardClick = (img) => {
    const selectedProject = siteData.projects.details.find(
      (detail) => detail.title === img.alt
    );
    
    if (selectedProject) {
      setModalProject(selectedProject);
    }
  };

  return (
    <section className="relative py-24 px-2 md:px-8">
      <div className="mb-12 text-center px-4">
        <h2 className="text-4xl font-bold text-white mb-3">
          {siteData.projects.title}
        </h2>
        <p className="text-base text-[#b8b8b8] text-center mb-10 max-w-[1440px] mx-auto">
          {siteData.projects.description}
        </p>
      </div>
      <div className="flex flex-col gap-8">
        <ProjectLine
          images={siteData.projects.line1}
          reverse={false}
          onCardClick={handleCardClick}
        />
        <ProjectLine
          images={siteData.projects.line2}
          reverse={true}
          onCardClick={handleCardClick}
        />
      </div>
      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}