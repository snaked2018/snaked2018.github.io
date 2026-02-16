import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import LogoSlider from "@/components/LogoSlider";
import AboutMeDraggable from "@/components/AboutMeDraggable";
import Footer from "@/components/Footer";
import ExperienceSection from "@/components/ExperienceSection";
import SkillSection from "@/components/SkillSection";
import WebAppProjects from "@/components/WebAppProjects";
import ProjectSection from "@/components/ProjectSection";
import ContactSection from "@/components/ContactSection";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* <CustomCursor /> */}
      <Header />
      <main>
        <HeroSection />
        <LogoSlider />
        {/* <AboutMeDraggable /> Working Progress */}
        <ExperienceSection />
        {/* <SkillSection /> */}
        <WebAppProjects />
        <ProjectSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}