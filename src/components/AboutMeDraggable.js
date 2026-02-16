"use client";
import { useState } from "react";
import Image from "next/image";
import { Box, Card, Typography, Button } from "@mui/material";
import { createTheme, ThemeProvider, responsiveFontSizes } from "@mui/material/styles";
import { FaMapMarkerAlt, FaGlobe, FaUser, FaCode, FaCheckCircle, FaJs, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FaReact, FaNodeJs, FaShopify, FaHtml5, FaGitAlt, FaWordpress, FaFigma } from "react-icons/fa";
import { SiMongodb, SiExpress, SiRemix, SiPhp, SiTypescript } from "react-icons/si";
import siteData from "@/data/siteData.json";

// Custom dark theme matching branding
let theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#ffffff",
    },
    secondary: {
      main: "#b8b8b8",
    },
    background: {
      default: "#000000",
      paper: "#0f0f0f",
    },
    text: {
      primary: "#ffffff",
      secondary: "#a0a0a0",
    },
    divider: "#333333",
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: "linear-gradient(to right, #000000, #1F1F1F, #000000)",
          border: "1px solid #454545",
          borderRadius: 20,
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

// All skill icons
const skillIcons = {
  "React.js": <FaReact />,
  "Node.js": <FaNodeJs />,
  "Shopify": <FaShopify />,
  "Remix": <SiRemix />,
  "MongoDB": <SiMongodb />,
  "Express.js": <SiExpress />,
  "HTML5": <FaHtml5 />,
  "PHP": <SiPhp />,
  "WordPress": <FaWordpress />,
  "Git": <FaGitAlt />,
  "TypeScript": <SiTypescript />,
  "Figma": <FaFigma />,
  "JavaScript": <FaJs />,
  "Shopify Plus": <FaShopify />,
};

// Get all skills from siteData
const allSkills = siteData.personal.profession.skillList || [];

// Highlighted skills with progress levels
const highlightedSkills = [
  { name: "Shopify Plus", level: 95, icon: <FaShopify /> },
  { name: "JavaScript", level: 92, icon: <FaJs /> },
  { name: "Node.js", level: 88, icon: <FaNodeJs /> },
];

const aboutContent = {
  intro: {
    title: "About Me",
    subtitle: "Shopify Developer & Full-Stack Enthusiast",
    description: [
      "Hi, I'm Ron Reciproco — Fullstack Developer with a passion for building creative, high-performing eCommerce experiences!",
      "My journey started back in 2010 as a Private Server Developer for Ragnarok Online, where I managed the full lifecycle of server development — from game updates and patch releases to web hosting and domain management. This early experience gave me a solid foundation in technical problem-solving.",
      "Since transitioning to web development in 2018, I've specialized in Shopify Plus development, working with major brands like Sunnies Studios (60+ stores), PodVapes (500K+ customers), and Umbra Digital. I build custom storefronts, integrate complex features like virtual try-on and prescription workflows, and optimize for high traffic and conversions.",
      "My technical stack includes Shopify Liquid, JavaScript (React/Next.js), Node.js, PHP, and modern eCommerce tools. I focus on creating smooth, engaging user experiences with attention to SEO and performance.",
    ],
  },
  stats: [
    { label: "Years Experience", value: "8+" },
    { label: "Projects Completed", value: "300+" },
    { label: "Stores Launched", value: "60+" },
    { label: "Tech Stack", value: "MERN" },
  ],
  location: "Philippines (GMT+8)",
  availability: "Remote Worldwide",
};

function SkillBar({ skill }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
        <Box sx={{ color: "primary.main", mr: 1.5, fontSize: 20, display: "flex" }}>
          {skill.icon}
        </Box>
        <Typography variant="body1" sx={{ fontWeight: 500, flex: 1 }}>
          {skill.name}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {skill.level}%
        </Typography>
      </Box>
      <Box
        sx={{
          height: 8,
          bgcolor: "#1a1a1a",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            height: "100%",
            width: `${skill.level}%`,
            background: "linear-gradient(90deg, #ffffff 0%, #a0a0a0 100%)",
            borderRadius: 4,
            transition: "width 1s ease-in-out",
          }}
        />
      </Box>
    </Box>
  );
}

function StatCard({ label, value }) {
  return (
    <Card
      sx={{
        p: 2.5,
        textAlign: "center",
        background: "linear-gradient(to right, #000000, #1F1F1F, #000000)",
        border: "1px solid #454545",
        borderRadius: 3,
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: "#666666",
          transform: "translateY(-4px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: "primary.main",
          mb: 0.5,
        }}
      >
        {value}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          fontSize: "0.75rem",
          textTransform: "uppercase",
          letterSpacing: "1px",
        }}
      >
        {label}
      </Typography>
    </Card>
  );
}

function SkillChip({ skill }) {
  const icon = skillIcons[skill] || <FaCode />;
  
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: 2.5,
        py: 1.5,
        bgcolor: "rgba(255,255,255,0.03)",
        border: "1px solid #454545",
        borderRadius: 2.5,
        transition: "all 0.2s ease",
        "&:hover": {
          bgcolor: "rgba(255,255,255,0.08)",
          borderColor: "#666666",
          transform: "translateY(-2px)",
        },
      }}
    >
      <Box sx={{ fontSize: 18, color: "primary.main", display: "flex" }}>
        {icon}
      </Box>
      <Typography variant="body2" sx={{ fontWeight: 500, whiteSpace: "nowrap" }}>
        {skill}
      </Typography>
    </Box>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 2,
        bgcolor: "rgba(255,255,255,0.02)",
        borderRadius: 2,
        border: "1px solid #454545",
        transition: "all 0.2s ease",
        "&:hover": {
          bgcolor: "rgba(255,255,255,0.05)",
          borderColor: "#555555",
        },
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          bgcolor: "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "primary.main",
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
          {label}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

export default function AboutMeDraggable() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <section
        id="about"
        className="relative pt-24 pb-8 px-2 lg:px-8 overflow-x-hidden"
        sx={{
          position: "relative",
          py: { xs: 10, md: 16 },
          overflow: "hidden",
          bgcolor: "background.default",
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "-5%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(80,80,120,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "5%",
            right: "-8%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(100,60,100,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <Box sx={{ maxWidth: 1440, mx: "auto", px: { xs: 1, md: 5 }, overflow: "hidden" }}>
          {/* Section Header */}
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-3">
              {siteData.personal.profession.title}
            </h2>
            <p className="text-base text-[#b8b8b8] text-center mb-10 max-w-xl mx-auto">
              {siteData.personal.profession.skills}
            </p>
          </Box>

          {/* Main Content Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 4,
              mb: 6,
            }}
          >
            {/* Left Column - Intro */}
            <Box>
              <Card sx={{ p: { xs: 3, md: 4 }, height: "100%" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      bgcolor: "rgba(255,255,255,0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "primary.main",
                    }}
                  >
                    <FaUser size={24} />
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {aboutContent.intro.title}
                  </Typography>
                </Box>

                <Box
                  component="ul"
                  sx={{
                    listStyle: "none",
                    p: 0,
                    m: 0,
                    display: { xs: "block", md: "block" },
                    "& li": {
                      color: "text.secondary",
                      fontSize: { xs: "0.95rem", md: "1rem" },
                      lineHeight: 1.8,
                      mb: 2,
                      position: "relative",
                      pl: 3,
                      display: { xs: isExpanded ? "block" : "none", md: "block" },
                      "&:first-of-type": {
                        display: "block",
                      },
                      "&::before": {
                        content: '"•"',
                        position: "absolute",
                        left: 0,
                        color: "rgba(255,255,255,0.3)",
                      },
                    },
                  }}
                >
                  {aboutContent.intro.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </Box>

                {/* Show More Button - Mobile Only */}
                <Box sx={{ display: { xs: "flex", md: "none" }, justifyContent: "center", mt: 2 }}>
                  <Button
                    onClick={() => setIsExpanded(!isExpanded)}
                    sx={{
                      color: "primary.main",
                      textTransform: "none",
                      fontSize: "0.9rem",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    {isExpanded ? (
                      <>
                        Show Less <FaChevronUp size={12} />
                      </>
                    ) : (
                      <>
                        Show More <FaChevronDown size={12} />
                      </>
                    )}
                  </Button>
                </Box>

                {/* Info Cards */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                    gap: 2,
                    mt: 3,
                  }}
                >
                  <InfoCard icon={<FaMapMarkerAlt />} label="Location" value={aboutContent.location} />
                  <InfoCard icon={<FaGlobe />} label="Availability" value={aboutContent.availability} />
                </Box>
              </Card>
            </Box>

            {/* Right Column - Skills */}
            <Box>
              <Card sx={{ p: { xs: 3, md: 4 }, height: "100%" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      bgcolor: "rgba(255,255,255,0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "primary.main",
                    }}
                  >
                    <FaCode size={24} />
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Skills & Expertise
                  </Typography>
                </Box>

                {/* Skill Bars - Highlighted Skills */}
                {highlightedSkills.map((skill, idx) => (
                  <SkillBar key={idx} skill={skill} />
                ))}

                {/* Core Stack - All Other Skills */}
                <Box sx={{ mt: 4 }}>
                  <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                    Core Stack & Tools
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
                      gap: 1.5,
                    }}
                  >
                    {allSkills
                      .filter(
                        (s) =>
                          s !== "Shopify Plus" &&
                          s !== "JavaScript" &&
                          s !== "Node.js"
                      )
                      .map((skill, idx, arr) => (
                        <Box
                          key={idx}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                            px: 2.5,
                            py: 1.5,
                            bgcolor: "rgba(255,255,255,0.03)",
                            border: "1px solid #454545",
                            borderRadius: 2.5,
                            transition: "all 0.2s ease",
                            "&:hover": {
                              bgcolor: "rgba(255,255,255,0.08)",
                              borderColor: "#666666",
                              transform: "translateY(-2px)",
                            },
                          }}
                        >
                          <Box sx={{ fontSize: 18, color: "primary.main", display: "flex" }}>
                            {skillIcons[skill] || <FaCode />}
                          </Box>
                          <Typography variant="body2" sx={{ fontWeight: 500, whiteSpace: "nowrap" }}>
                            {skill}
                          </Typography>
                        </Box>
                      ))}
                    {/* Additional tech tags */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        px: 2.5,
                        py: 1.5,
                        bgcolor: "rgba(255,255,255,0.03)",
                        border: "1px solid #454545",
                        borderRadius: 2.5,
                        transition: "all 0.2s ease",
                        "&:hover": {
                          bgcolor: "rgba(255,255,255,0.08)",
                          borderColor: "#666666",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >

                      <Box sx={{ fontSize: 18, color: "primary.main", display: "flex" }}>
                        <FaCode />
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 500, whiteSpace: "nowrap" }}>
                        Next.js
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Card>
            </Box>
          </Box>

          {/* Stats Row */}
          <Box
            sx={{
              display: { xs: "none", md: "grid" },
              gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
              gap: 3,
            }}
          >
            {aboutContent.stats.map((stat, idx) => (
              <StatCard key={idx} label={stat.label} value={stat.value} />
            ))}
          </Box>
        </Box>
      </section>
    </ThemeProvider>
  );
}
