import React, { useState, useEffect } from "react";
import MouseEffects from "./MouseEffects";
import Navigation from "./Navigation";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import EducationSection from "./EducationSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import { GraduationCap, Globe, Brain, Layers, Palette, Brush, Code, Database, Monitor, Award, Calendar, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

const skillIcons = [
  <Layers size={48} />, <Palette size={48} />, <Brush size={48} />, <Code size={48} />, <Database size={48} />, <Brain size={48} />, <Monitor size={48} />
];

const CVLandingPage = () => {
  const { t } = useTranslation();
  const [currentSkill, setCurrentSkill] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored ? stored === 'dark' : true;
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mouseTrail, setMouseTrail] = useState([]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  // Track mouse movement
  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setMouseTrail((prev) => [
        ...prev.slice(-8),
        { x: e.clientX, y: e.clientY, id: Date.now() },
      ]);
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);

  // Локализованные данные из JSON
  const qualities = t('about.qualities', { returnObjects: true });
  const skillsListRaw = t('skillsList', { returnObjects: true });
  const skillsList = skillsListRaw.map((skill, idx) => ({
    ...skill,
    icon: skillIcons[idx],
    level: [85, 95, 90, 50, 80, 88, 92][idx],
    color: [
      "from-red-500 to-red-700",
      "from-red-700 to-red-900",
      "from-red-600 to-red-800",
      "from-red-600 to-red-800",
      "from-red-600 to-black",
      "from-black to-red-800",
      "from-red-500 to-black"
    ][idx]
  }));
  const education = t('educationList', { returnObjects: true }).map((edu, idx) => ({
    ...edu,
    icon: <GraduationCap size={40} className="text-red-500" />,
    link: edu.link
  }));
  const languages = t('languagesList', { returnObjects: true }).map((lang, idx) => ({
    ...lang,
    icon: <Globe size={32} className={`text-red-${500 + idx * 100}`} />,
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skillsList.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [skillsList.length]);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );
    ["home", "about", "skills", "education", "contacts"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const nextSkill = () => setCurrentSkill((prev) => (prev + 1) % skillsList.length);
  const prevSkill = () => setCurrentSkill((prev) => (prev - 1 + skillsList.length) % skillsList.length);

  return (
    <div
      className={`min-h-screen transition-all duration-500 overflow-x-hidden cursor-none ${
        isDarkMode
          ? "bg-gradient-to-br from-black via-gray-900 to-red-950 text-white"
          : "bg-gradient-to-br from-white via-gray-50 to-red-50 text-black"
      }`}
    >
      <MouseEffects mousePosition={mousePosition} mouseTrail={mouseTrail} isDarkMode={isDarkMode} />
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse ${
            isDarkMode ? "bg-red-900/10" : "bg-red-100/50"
          }`}
        ></div>
        <div
          className={`absolute top-3/4 right-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000 ${
            isDarkMode ? "bg-black/20" : "bg-gray-200/50"
          }`}
        ></div>
        <div
          className={`absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl animate-pulse delay-2000 ${
            isDarkMode ? "bg-red-800/10" : "bg-red-200/50"
          }`}
        ></div>
      </div>
      <Navigation isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <HeroSection isDarkMode={isDarkMode} />
      <AboutSection isDarkMode={isDarkMode} isVisible={isVisible} qualities={qualities} />
      <SkillsSection
        isDarkMode={isDarkMode}
        skills={skillsList}
        currentSkill={currentSkill}
        setCurrentSkill={setCurrentSkill}
        nextSkill={nextSkill}
        prevSkill={prevSkill}
        languages={languages}
      />
      <EducationSection isDarkMode={isDarkMode} isVisible={isVisible} education={education} />
      <ContactSection isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} />
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out 0.5s both;
        }
      `}</style>
    </div>
  );
};

export default CVLandingPage; 