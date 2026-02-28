"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand, FaRedo, FaPlay } from "react-icons/fa";

export default function GallerySnippet({ 
  title = "Project Gallery", 
  subtitle = "Click on the tags below to highlight related images",
  features = [],
  galleryImages = [],
  accentColor = "#6D90B1"
}) {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeTag, setActiveTag] = useState(null);
  const [showAllImages, setShowAllImages] = useState(true);
  const [highlightedImage, setHighlightedImage] = useState(null);
  const [modalImage, setModalImage] = useState(null);
  const [imageRotation, setImageRotation] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleFeatureClick = (idx) => {
    setActiveFeature(idx);
    setActiveTag(null);
    setHighlightedImage(null);
    setShowAllImages(false);
  };

  const handleTagClick = (tag, featureIndex) => {
    setActiveFeature(featureIndex);
    setActiveTag(tag);
    // Highlight all images that have this tag
    setHighlightedImage(null);
  };

  // Get all unique tags from features
  const allTags = [...new Set(features.flatMap(f => f.tags))];

  // Filter images based on active feature or tag
  const filteredImages = activeTag
    ? galleryImages.filter(img => img.tags.includes(activeTag))
    : showAllImages
      ? galleryImages
      : galleryImages.filter(img => img.featureIndex === activeFeature);

  // Show all images if filtered result is empty
  const displayImages = filteredImages.length > 0 ? filteredImages : galleryImages;

  const openModal = (image) => {
    setModalImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalImage(null);
    setImageRotation(0);
    document.body.style.overflow = 'auto';
  };

  const rotateImage = () => {
    setIsRotating(true);
    setImageRotation((prev) => (prev + 90) % 360);
    setTimeout(() => setIsRotating(false), 100);
  };

  const navigateModal = (direction) => {
    const currentIndex = displayImages.findIndex(img => img.id === modalImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % displayImages.length;
    } else {
      newIndex = (currentIndex - 1 + displayImages.length) % displayImages.length;
    }
    
    setModalImage(displayImages[newIndex]);
  };

  // Touch swipe handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    // Don't navigate if rotate button was clicked
    if (isRotating) return;
    
    const swipeThreshold = 50;
    const diff = touchStartX.current - touchEndX.current;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        navigateModal('next');
      } else {
        navigateModal('prev');
      }
    }
    
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold text-white mb-4 text-center">
        {title}
      </h2>
      <p className="text-white/50 text-center mb-8 max-w-2xl mx-auto">
        {subtitle}
      </p>

      {/* Feature Navigation */}
      {features.length > 0 && (
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature, idx) => (
            <button
              key={feature.title}
              onClick={() => handleFeatureClick(idx)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeFeature === idx
                  ? 'text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
              style={{
                backgroundColor: activeFeature === idx ? accentColor : undefined
              }}
            >
              {feature.title}
            </button>
          ))}
        </div>
      )}

      {/* Feature Description */}
      {features.length > 0 && features[activeFeature] && !showAllImages && (
        <div className="mb-12 p-8 bg-white/5 rounded-2xl border border-white/10 max-w-4xl mx-auto text-center">
          <h3 
            className="text-2xl font-bold text-white mb-3"
            style={{ color: accentColor }}
          >
            {features[activeFeature].title}
          </h3>
          <p className="text-white/70 text-lg mb-6">
            {features[activeFeature].description}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {features[activeFeature]?.tags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag, activeFeature)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTag === tag
                    ? 'text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/10'
                }`}
                style={{
                  backgroundColor: activeTag === tag ? accentColor : undefined
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tags Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        <button
          onClick={() => {
            setActiveTag(null);
            setHighlightedImage(null);
            setShowAllImages(true);
          }}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            activeTag === null
              ? 'text-white'
              : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
          }`}
          style={{
            backgroundColor: activeTag === null ? accentColor : undefined
          }}
        >
          All Images
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag, activeFeature)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTag === tag
                ? 'text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
            }`}
            style={{
              backgroundColor: activeTag === tag ? accentColor : undefined
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayImages.map((image) => (
          <div
            key={image.id}
            className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all duration-500 cursor-pointer group ${
              activeTag && image.tags.includes(activeTag)
                ? 'scale-105'
                : 'border-transparent opacity-80 hover:opacity-100'
            }`}
            style={{
              borderColor: activeTag && image.tags.includes(activeTag) ? accentColor : undefined,
              boxShadow: activeTag && image.tags.includes(activeTag) ? `0 20px 40px ${accentColor}33` : undefined
            }}
            onClick={() => openModal(image)}
          >
            {image.src.match(/\.(mov|mp4)$/i) ? (
              <video
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            ) : (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
              />
            )}
            {/* Hover overlay with expand icon */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                {image.src.match(/\.(mov|mp4)$/i) ? (
                  <FaPlay className="text-white text-xl ml-1" />
                ) : (
                  <FaExpand className="text-white text-xl" />
                )}
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white text-sm font-medium">{image.alt}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {image.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded text-xs text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {activeTag && image.tags.includes(activeTag) && (
              <div 
                className="absolute top-3 right-3 px-3 py-1 text-white text-xs font-medium rounded-full"
                style={{ backgroundColor: accentColor }}
              >
                ✨ Highlighted
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalImage && (
        <div 
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/90 backdrop-blur-md overflow-y-auto"
          onClick={closeModal}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Close button */}
          <button
            className="fixed top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-50"
            onClick={(e) => {
              e.stopPropagation();
              closeModal();
            }}
          >
            <FaTimes className="text-xl" />
          </button>

          {/* Navigation buttons */}
          {displayImages.length > 1 && (
            <>
              <button
                className="fixed left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateModal('prev');
                }}
              >
                <FaChevronLeft className="text-xl" />
              </button>
              <button
                className="fixed right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateModal('next');
                }}
              >
                <FaChevronRight className="text-xl" />
              </button>
            </>
          )}

          {/* Image */}
          <div 
            className="relative w-full max-w-6xl mx-4 py-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title and Tags at top */}
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-semibold text-white mb-3">{modalImage.alt}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {modalImage.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className={`w-full md:w-auto md:max-w-full rounded-xl overflow-hidden bg-black shadow-2xl flex justify-center items-center transition-all duration-300 ${
              imageRotation % 180 !== 0 ? 'h-screen max-h-none py-4' : ''
            }`}>
              {modalImage.src.match(/\.(mov|mp4)$/i) ? (
                <video
                  src={modalImage.src}
                  alt={modalImage.alt}
                  controls
                  className={`max-h-[80vh] w-auto object-contain ${
                    imageRotation % 180 !== 0 ? 'h-full w-auto max-w-[90vw]' : 'w-full md:w-auto md:max-w-full'
                  }`}
                  style={{ transform: `rotate(${imageRotation}deg)` }}
                />
              ) : (
                <Image
                  src={modalImage.src}
                  alt={modalImage.alt}
                  width={1200}
                  height={800}
                  className={`object-contain transition-all duration-300 ${
                    imageRotation % 180 !== 0 ? 'h-full w-auto max-w-[90vw]' : 'w-full md:w-auto md:max-w-full h-auto'
                  }`}
                  style={{ transform: `rotate(${imageRotation}deg)` }}
                  priority
                  unoptimized
                />
              )}
            </div>
            <button
              className="fixed top-16 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-50 md:hidden"
              onClick={(e) => {
                e.stopPropagation();
                rotateImage();
              }}
            >
              <FaRedo className="text-xl" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
