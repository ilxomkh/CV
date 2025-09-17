import { Calendar, GraduationCap, MapPin } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";

const EducationSection = ({ isDarkMode, isVisible, education }) => {
  const { t } = useTranslation();
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        <h2
          className={`text-4xl md:text-5xl font-bold text-center mb-16 bg-clip-text text-transparent ${
            isDarkMode
              ? "bg-gradient-to-r from-white to-red-400"
              : "bg-gradient-to-r from-black to-red-600"
          }`}
        >
          {t("education.title")}
        </h2>
        <div className="space-y-8">
          {education.map((edu, index) => (
            <a
              key={index}
              href={edu.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div
                className={`transform transition-all duration-1000 delay-${
                  index * 200
                } ${
                  isVisible["education"]
                    ? "translate-y-0 opacity-100"
                    : "translate-y-20 opacity-0"
                }`}
              >
                <div
                  className={`backdrop-blur-lg rounded-3xl p-8 border shadow-md shadow-red-600/20 transition-all duration-300 ${
                    isDarkMode
                      ? "bg-black/30 border-red-900/30 hover:shadow-red-500/25"
                      : "bg-white/60 border-red-200/50 hover:shadow-red-400/25"
                  } hover:scale-[1.03] cursor-none`}
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                    <div>{edu.icon}</div>
                    <div className="flex-1">
                      <h3
                        className={`text-2xl font-bold mb-2 ${
                          isDarkMode
                            ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                            : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
                        }`}
                      >
                        {edu.title}
                      </h3>
                      <p
                        className={`text-xl mb-2 ${
                          isDarkMode
                            ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                            : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
                        }`}
                      >
                        {edu.institution}
                      </p>
                      <div
                        className={`flex flex-col sm:flex-row sm:space-x-6 ${
                          isDarkMode
                            ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                            : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
                        }`}
                      >
                        <span className="flex items-center space-x-2">
                          {edu.period && (
                            <>
                            <span><Calendar className={isDarkMode ? "text-red-400" : "text-red-600"} size={20} /></span>
                              <span>{edu.period}</span>
                            </>
                          )}
                        </span>
                        <span className="flex items-center space-x-2">
                          {edu.location && (
                            <>
                            <span><MapPin className={isDarkMode ? "text-red-400" : "text-red-600"} size={20} /></span>
                              <span>{edu.location}</span>
                            </>
                          )}
                        </span>
                        <span className="flex items-center space-x-2">
                          {edu.degree && (
                            <>
                            <span><GraduationCap className={isDarkMode ? "text-red-400" : "text-red-600"} size={20} /></span>
                              <span>{edu.degree}</span>
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
