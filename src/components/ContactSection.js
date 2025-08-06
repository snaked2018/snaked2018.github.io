"use client";
import { useState } from "react";
import Image from "next/image";
import siteData from "@/data/siteData.json";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ success: false, message: "" });
  const { personal, business } = siteData;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Update your handleSubmit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ success: false, message: "" });

    try {
      // Replace with your Formspree form ID
      const response = await fetch("https://formspree.io/f/myzpkjqj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus({
          success: true,
          message: "Thanks for reaching out! I'll get back to you soon."
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: "Something went wrong. Please try again or email me directly."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 z-0"></div>
      
      {/* Content container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Let&#39;s Connect
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or want to chat about tech? Reach out and let&#39;s create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact form */}
          <div className="bg-nav-gradient border border-[#454545] rounded-2xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-[#454545] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/25 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-[#454545] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/25 transition-all"
                    placeholder="Your email"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-black/30 border border-[#454545] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/25 transition-all"
                  placeholder="What's this about?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-black/30 border border-[#454545] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/25 transition-all resize-none"
                  placeholder="Tell me about your project or inquiry..."
                ></textarea>
              </div>
              
              {submitStatus.message && (
                <div className={`p-4 rounded-lg ${submitStatus.success ? 'bg-green-900/40 text-green-200 border border-green-700' : 'bg-red-900/40 text-red-200 border border-red-700'}`}>
                  {submitStatus.message}
                </div>
              )}
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="relative hover-silver-border flex items-center justify-center px-5 py-2.5 md:py-3 w-full text-white text-sm font-medium rounded-full hover:bg-[#222] transition duration-300 overflow-hidden"
              >
                <span className="silver-border absolute inset-0 rounded-full silver-gradient blur-sm"></span>
                <span className="absolute inset-[1.5px] rounded-full bg-[#111] z-10"></span>
                <span className="flex items-center gap-2 relative z-20">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="object-contain">
                        <path d="M22 2L11 13"></path>
                        <path d="M22 2L15 22L11 13L2 9L22 2Z"></path>
                      </svg>
                      Send Message
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
          
          {/* Contact info */}
          <div className="space-y-8">
            <div className="bg-nav-gradient border border-[#454545] rounded-2xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center flex-shrink-0 border border-[#454545]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Email</p>
                    <a href={`mailto:${personal.email}`} className="text-white hover:text-gray-300 transition-colors">
                      {personal.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center flex-shrink-0 border border-[#454545]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Phone</p>
                    <a href={`tel:${personal.phone}`} className="text-white hover:text-gray-300 transition-colors">
                      {personal.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center flex-shrink-0 border border-[#454545]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Location</p>
                    <p className="text-white">{personal.location}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Social links */}
            <div className="bg-nav-gradient border border-[#454545] rounded-2xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-6">Connect with Me</h3>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href={personal.socialLinks.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-black/40 hover:bg-black transition-all border border-[#454545] text-white hover:scale-110"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
                <a 
                  href={personal.socialLinks.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-black/40 hover:bg-black transition-all border border-[#454545] text-white hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a 
                  href={personal.socialLinks.upwork} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-black/40 hover:bg-black transition-all border border-[#454545] text-white hover:scale-110"
                  aria-label="Upwork"
                >
                  <SiUpwork className="w-5 h-5" />
                </a>
                <a 
                  href={personal.socialLinks.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-black/40 hover:bg-black transition-all border border-[#454545] text-white hover:scale-110"
                  aria-label="Facebook"
                >
                  <FaFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            {/* Brand logo */}
            {/* <div className="hidden lg:flex justify-center items-center p-6">
              <Image
                src={business.logo}
                alt={business.name}
                width={120}
                height={80}
                className="w-[120px] h-[80px] object-contain opacity-60"
              />
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}