import React, { useState } from "react";
import IKHB from "../assets/ikh.jpg";
import {
  Download,
  ExternalLink,
  Code,
  Layers,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const HeroSection = ({ isDarkMode }) => {
  const { t } = useTranslation();
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const techs = [
    { name: "React", url: "https://react.dev/" },
    {
      name: "JavaScript",
      url: "https://developer.mozilla.org/docs/Web/JavaScript",
    },
    { name: "TailwindCSS", url: "https://tailwindcss.com/" },
    { name: "HTML", url: "https://developer.mozilla.org/docs/Web/HTML" },
    { name: "CSS", url: "https://developer.mozilla.org/docs/Web/CSS" },
    { name: "Git", url: "https://git-scm.com/" },
    { name: "EXB", url: "https://developers.arcgis.com/experience-builder/" },
  ];

  // Пример документов для скачивания
  const documents = [
    { label: "CV (RU, docx)", file: "/cv_files/cv_ru.docx" },
    { label: "CV (ENG, docx)", file: "/cv_files/cv_eng.docx" },
    { label: "CV (UZ, docx)", file: "/cv_files/cv_uz.docx" },
    { label: "CV (ЎЗ, docx)", file: "/cv_files/cv_cryl.docx" },

    // Можно добавить другие форматы и языки
  ];

  const handleDownloadAll = () => {
    documents.forEach((doc) => {
      const link = document.createElement('a');
      link.href = doc.file;
      link.download = doc.file.split('/').pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  return (
    <section
      id="главная"
      className="flex items-center justify-center relative pt-20 px-4"
    >
      {/* Main Card */}
      <div
        className={`relative w-full mx-auto rounded-3xl overflow-hidden animate-scale-in ${
          isDarkMode ? "" : ""
        }`}
      >
        {/* Header Section */}
        <div className={`relative p-8 lg:p-12 ${isDarkMode ? "" : ""}`}>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left - Info */}
            <div className="space-y-6 text-white">
              <div className="animate-slide-in-left text-center border-b-2 border-gray-500">
                <h1
                  className={`text-4xl lg:text-5xl font-bold mb-2 ${
                    isDarkMode
                      ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                      : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
                  }`}
                >
                  {t("hero.name")}
                </h1>
                <p
                  className={`text-xl lg:text-2xl font-medium mb-4 ${
                    isDarkMode
                      ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                      : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
                  }`}
                >
                  {t("hero.subtitle")}
                </p>
              </div>
              <div
                className="text-center mb-8 animate-fade-in-up"
                style={{ animationDelay: "400ms" }}
              >
                <p
                  className={`text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto ${
                    isDarkMode
                      ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                      : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
                  }`}
                >
                  {t("hero.description")}
                </p>
              </div>

              {/* Technologies */}
              <div
                className="text-center mb-8 animate-fade-in-up"
                style={{ animationDelay: "600ms" }}
              >
                <div className="flex flex-wrap gap-3 justify-center">
                  {techs.map((tech, index) => (
                    <a
                      key={tech.name}
                      href={tech.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 animate-fade-in-up ${
                        isDarkMode
                          ? "bg-gray-700 text-gray-300 hover:bg-red-600 hover:text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-red-500 hover:text-white"
                      }`}
                      style={{ animationDelay: `${800 + index * 100}ms` }}
                    >
                      {tech.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div
                className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-in-up"
                style={{ animationDelay: "1400ms" }}
              >
                <button
                  className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl font-semibold transition-all duration-300 hover:scale-105 group cursor-none"
                  onClick={handleDownloadAll}
                >
                  <span className="flex items-center justify-center">
                    <Download className="mr-3 group-hover:animate-bounce" size={20} />
                    {t("hero.download")}
                  </span>
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById("контакты");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`px-8 py-4 border-2 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 group cursor-none ${
                    isDarkMode
                      ? "border-red-500 text-red-400 hover:bg-red-500/10"
                      : "border-red-600 text-red-600 hover:bg-red-500/10"
                  }`}
                >
                  <span className="flex items-center justify-center">
                    <ExternalLink
                      className="mr-3 group-hover:rotate-45 transition-transform"
                      size={20}
                    />
                    {t("hero.contact")}
                  </span>
                </button>
              </div>

            </div>

            {/* Right - Photo */}
            <div className="flex justify-center lg:justify-end animate-slide-in-right">
              <div className="relative group">
                <div className="w-full h-full rounded-2xl overflow-hidden border-4 border-white/20 shadow-md shadow-red-600/20 group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={IKHB}
                    alt={t("hero.name")}
                    className="w-1/2 h-1/2 object-cover"
                  />
                </div>
                {/* Tech icons floating around photo */}
                <div
                  className={`absolute -top-3 -left-3 p-3 backdrop-blur-sm rounded-xl animate-float ${
                    isDarkMode
                      ? "text-white bg-white/20"
                      : "text-red-500 bg-red-200/50"
                  }`}
                >
                  <Code size={20} />
                </div>
                <div
                  className={`absolute -top-3 -right-3 p-3 backdrop-blur-sm rounded-xl animate-float ${
                    isDarkMode
                      ? "text-white bg-white/20"
                      : "text-red-500 bg-red-200/50"
                  }`}
                  style={{ animationDelay: "1s" }}
                >
                  <Layers size={20} />
                </div>
                <div
                  className={`absolute -bottom-3 -left-3 p-3 backdrop-blur-sm rounded-xl animate-float ${
                    isDarkMode
                      ? "text-white bg-white/20"
                      : "text-red-500 bg-red-200/50"
                  }`}
                  style={{ animationDelay: "2s" }}
                >
                  <MapPin size={20} />
                </div>
                <div
                  className={`absolute -bottom-3 -right-3 p-3  backdrop-blur-sm rounded-xl animate-float ${
                    isDarkMode
                      ? "text-white bg-white/20"
                      : "text-red-500 bg-red-200/50"
                  }`}
                  style={{ animationDelay: "1.5s" }}
                >
                  <Mail size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes scale-in {
            from {
              transform: scale(0.9);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }
          @keyframes slide-in-left {
            from {
              transform: translateX(-50px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          @keyframes slide-in-right {
            from {
              transform: translateX(50px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          @keyframes slide-in-up {
            from {
              transform: translateY(30px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          @keyframes fade-in-up {
            from {
              transform: translateY(20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          @keyframes float {
            0%,
            100% {
              transform: translateY(0) rotate(0deg);
            }
            50% {
              transform: translateY(-10px) rotate(10deg);
            }
          }
          .animate-scale-in {
            animation: scale-in 0.8s ease-out;
          }
          .animate-slide-in-left {
            animation: slide-in-left 0.8s ease-out forwards;
            opacity: 0;
          }
          .animate-slide-in-right {
            animation: slide-in-right 0.8s ease-out forwards;
            opacity: 0;
          }
          .animate-slide-in-up {
            animation: slide-in-up 0.8s ease-out forwards;
            opacity: 0;
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.6s ease-out forwards;
            opacity: 0;
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    </section>
  );
};

export default HeroSection;
