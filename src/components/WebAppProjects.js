"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCode, FaServer, FaExternalLinkAlt, FaHtml5, FaDatabase, FaCloud, FaLayerGroup, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { SiShopify, SiTailwindcss, SiPhp } from "react-icons/si";

const webApps = [
  {
    id: "sunnies",
    title: "Sunnies Studios",
    type: "Shopify Plus Development",
    description: "Sunnies Studios is a popular Philippine-based lifestyle and eyewear brand known for stylish, trend-driven sunglasses and prescription glasses designed in-house since its founding in 2013. It has grown beyond eyewear into a broader lifestyle company with beauty and café concepts, and is recognized for accessible fashion and retail experiences across the Philippines and Southeast Asia.",
    stacks: [
      { name: "Shopify Plus", icon: <SiShopify /> },
      { name: "JavaScript", icon: <FaCode /> },
      { name: "Vanilla CSS", icon: <FaHtml5 /> },
      { name: "Shopify API", icon: <FaLayerGroup /> },
    ],
    image: "/showcase/sunniesstudios.jpg",
    logo: "/logos/sunnies-studios.png",
    link: "/sunnies",
    color: "#6D90B1",
  },
  {
    id: "crm",
    title: "Remix CRM",
    type: "Full Stack Development",
    description: "A robust Customer Relationship Management system built for scalability.",
    stacks: [
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "PHP", icon: <SiPhp /> },
      { name: "Firebase", icon: <FaCloud /> },
      { name: "Material UI", icon: <FaDatabase /> },
    ],
    image: "/showcase-thumbnail/lemonjelly.webp",
    logo: "/logos/lemonjelly.png",
    link: "/crm",
    color: "#816F00",
  },
  {
    id: "ragnarok",
    title: "Remix Ragnarok Online",
    type: "Game Development",
    description: "A custom private server for the classic MMORPG Ragnarok Online.",
    stacks: [
      { name: "PHP", icon: <SiPhp /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "C++ Server", icon: <FaCode /> },
      { name: "VPS/cPanel", icon: <FaDatabase /> },
    ],
    image: "/showcase-thumbnail/workstitch.jpg",
    logo: "/logos/rathena.png",
    link: "/ragnarok",
    color: "#E8551A",
  },
];

export default function WebAppProjects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const currentX = useRef(0);

  const extendedApps = [
    webApps[(activeIndex - 1 + webApps.length) % webApps.length],
    webApps[activeIndex],
    webApps[(activeIndex + 1) % webApps.length],
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + webApps.length) % webApps.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % webApps.length);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    isDragging.current = true;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    currentX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!isDragging.current) return;
    const diff = startX.current - currentX.current;
    const threshold = 50;
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    isDragging.current = false;
  };

  // Mouse drag handlers for desktop
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    currentX.current = e.clientX;
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    currentX.current = e.clientX;
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    const diff = startX.current - currentX.current;
    const threshold = 50;
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    isDragging.current = false;
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseLeave = () => {
    if (isDragging.current) {
      isDragging.current = false;
      if (containerRef.current) {
        containerRef.current.style.cursor = 'grab';
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="webapps" className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10 px-0">
        <div className="text-center mb-12 px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            My Work Showcase
          </h2>
          <p className="text-base text-[#b8b8b8] max-w-2xl mx-auto">
            This showcase features real, live projects I’ve built as a Shopify and Fullstack Developer. These aren’t just personal demos — they’re working solutions created for actual businesses, focused on performance, functionality, and user experience.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative cursor-grab select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex items-center justify-center gap-1 md:gap-4">
            {extendedApps.map((app, idx) => {
              const isCenter = idx === 1;
              
              return (
                <div
                  key={`${app.id}-${idx}`}
                  className={`transition-all duration-500 ease-out ${
                    isCenter 
                      ? 'w-[90%] md:w-[55%] lg:w-[55%] z-20 scale-100 opacity-100' 
                      : 'w-[10%] md:w-[22%] lg:w-[22%] z-10 scale-95 opacity-50 md:opacity-60 blur-[1.5px]'
                  }`}
                >
                  <div
                    className={`group relative bg-nav-gradient border border-[#454545] rounded-2xl overflow-hidden transition-all duration-500 ${
                      isCenter ? 'hover:scale-[1.02] hover:shadow-2xl hover:border-white/30 cursor-pointer' : ''
                    }`}
                  >
                    <div className={`relative w-full overflow-hidden ${
                      isCenter ? 'h-[320px] md:h-[450px]' : 'h-[160px] md:h-[280px]'
                    }`}>
                      <Image
                        src={app.image}
                        alt={app.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 90vw, 55vw"
                        priority={isCenter}
                        draggable={false}
                      />
                      <div 
                        className="absolute inset-0 transition-opacity duration-300"
                        style={{ background: `linear-gradient(to bottom, transparent 25%, ${app.color}dd 100%)` }}
                      />
                      
                      <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/20">
                        {app.id === 'sunnies' ? (
                          <FaCode className="text-white text-sm" />
                        ) : (
                          <FaServer className="text-white text-sm" />
                        )}
                        <span className="text-white text-xs font-medium whitespace-nowrap">{app.type}</span>
                      </div>
                    </div>

                    <div className={`relative ${isCenter ? 'p-4 md:p-8 -mt-16 md:-mt-20' : 'p-2 md:p-4 -mt-10 md:-mt-12'} relative z-10 overflow-hidden`}>
                      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                        {/* <div className="bg-white rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                          <Image
                            src={app.logo}
                            alt={`${app.title} Logo`}
                            width={isCenter ? 40 : 28}
                            height={isCenter ? 40 : 28}
                            className={`object-contain ${isCenter ? 'w-10 h-10 p-2 md:w-14 md:h-14 md:p-3' : 'w-8 h-8 p-1 md:w-10 md:h-10 md:p-2'}`}
                          />
                        </div> */}
                        <h3 className={`font-bold text-white tracking-tight truncate ${
                          isCenter ? 'text-lg md:text-3xl' : 'text-xs md:text-base'
                        }`}>
                          {app.title}
                        </h3>
                      </div>

                      {isCenter && (
                        <p className="text-[#b8b8b8] text-xs md:text-base leading-relaxed mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">
                          {app.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-1 md:gap-2 mb-2 md:mb-4 overflow-hidden">
                        {app.stacks.slice(0, isCenter ? 4 : 2).map((stack, sIdx) => (
                          <div
                            key={stack.name + sIdx}
                            className={`flex items-center gap-1 bg-white/5 border border-white/10 rounded-lg text-white/80 whitespace-nowrap ${
                              isCenter ? 'px-2 py-1 text-xs md:px-3 md:py-1.5 md:text-sm' : 'px-1 py-0.5 text-[10px] md:px-2 md:py-1 md:text-xs'
                            }`}
                          >
                            <span className={isCenter ? 'text-sm md:text-base' : 'text-xs'}>{stack.icon}</span>
                            <span>{stack.name}</span>
                          </div>
                        ))}
                      </div>

                      {isCenter && (
                        <Link
                          href={app.link}
                          className="inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 bg-white text-black font-semibold rounded-lg text-xs md:text-sm transition-all duration-300 hover:bg-white/90 md:hover:gap-3 whitespace-nowrap"
                        >
                          <span>View Project</span>
                          <FaExternalLinkAlt className="text-[10px] md:text-xs" />
                        </Link>
                      )}
                    </div>

                    {isCenter && (
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className="absolute inset-0 rounded-2xl border-2 border-white/20" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation: Left Arrow + Pagination Dots + Right Arrow */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mt-6">
            <button
              onClick={handlePrev}
              className="w-10 h-10 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              <FaArrowLeft className="text-sm" />
            </button>
            
            <div className="flex items-center justify-center gap-2">
              {webApps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === activeIndex 
                      ? 'bg-white w-8' 
                      : 'bg-white/30 w-4 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={handleNext}
              className="w-10 h-10 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              <FaArrowRight className="text-sm" />
            </button>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center mx-2">
          <p className="text-white/50 text-sm">
            Want to see more of my work? Check out the{' '}
            <span className="text-white/70 underline underline-offset-4">project gallery</span> below.
          </p>
        </div>
      </div>
    </section>
  );
}
