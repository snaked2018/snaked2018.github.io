"use client";
import { useState, useEffect, useRef } from 'react';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursor1Position, setCursor1Position] = useState({ x: 0, y: 0 });
  const [cursor2Position, setCursor2Position] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hasBeenMoved, setHasBeenMoved] = useState(false);
  const animationRef = useRef(null);

  useEffect(() => {
    const addEventListeners = () => {
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseenter", onMouseEnter);
      document.addEventListener("mouseleave", onMouseLeave);
      document.addEventListener("mousedown", onMouseDown);
      document.addEventListener("mouseup", onMouseUp);
    };

    const removeEventListeners = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
    };

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!hasBeenMoved) setHasBeenMoved(true);
    };

    const onMouseDown = () => {
      setClicked(true);
    };

    const onMouseUp = () => {
      setClicked(false);
    };

    const onMouseLeave = () => {
      setHidden(true);
    };

    const onMouseEnter = () => {
      setHidden(false);
    };

    const handleLinkHoverEvents = () => {
      document.querySelectorAll("a, button, [role='button'], input[type='submit'], input[type='button']").forEach(el => {
        el.addEventListener("mouseenter", () => setLinkHovered(true));
        el.addEventListener("mouseleave", () => setLinkHovered(false));
      });
    };

    addEventListeners();
    handleLinkHoverEvents();

    return () => {
      removeEventListeners();
    };
  }, [hasBeenMoved]);

  useEffect(() => {
    const animate = () => {
      setCursor1Position(prev => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.15,
        y: prev.y + (mousePosition.y - prev.y) * 0.15
      }));
      setCursor2Position(prev => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.08,
        y: prev.y + (mousePosition.y - prev.y) * 0.08
      }));
      animationRef.current = requestAnimationFrame(animate);
    };

    if (hasBeenMoved) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mousePosition, hasBeenMoved]);

  const isMobile = typeof window !== 'undefined' && window.matchMedia("(max-width: 768px)").matches;
  if (isMobile || !hasBeenMoved) return null;

  return (
    <>
      <div
        className={`fixed rounded-full pointer-events-none z-[9999] transition-transform duration-150
          ${clicked ? 'scale-75' : 'scale-100'}
          ${hidden ? 'opacity-0' : 'opacity-100'}
          ${linkHovered ? 'w-6 h-6 bg-white/30 backdrop-blur-sm' : 'w-4 h-4 bg-white/80'}`}
        style={{
          left: `${cursor1Position.x}px`,
          top: `${cursor1Position.y}px`,
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'difference',
          boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)'
        }}
      />

      <div
        className={`fixed rounded-full pointer-events-none z-[9998] w-10 h-10 border-2 border-white/40
          ${clicked ? 'scale-90' : 'scale-100'}
          ${hidden ? 'opacity-0' : 'opacity-100'}
          ${linkHovered ? 'opacity-100 scale-150' : 'opacity-0 scale-100'}`}
        style={{
          left: `${cursor2Position.x}px`,
          top: `${cursor2Position.y}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'opacity 0.3s ease, transform 0.2s ease'
        }}
      />
    </>
  );
}