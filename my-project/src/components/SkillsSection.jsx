import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const SkillsSection = ({
  isDarkMode,
  skills,
  currentSkill,
  setCurrentSkill,
  nextSkill,
  prevSkill,
  languages,
}) => {
  const { t } = useTranslation();
  return (
    <section id="навыки" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        <h2
          className={`text-4xl md:text-5xl font-bold text-center mb-16 bg-clip-text text-transparent ${
            isDarkMode
              ? "bg-gradient-to-r from-white to-red-400"
              : "bg-gradient-to-r from-black to-red-600"
          }`}
        >
          {t("skills.title")}
        </h2>
        <div
          className={`relative backdrop-blur-lg rounded-3xl p-8 border ${
            isDarkMode
              ? "bg-black/30 border-red-900/30"
              : "bg-white/60 border-gray-200/70"
          }`}
        >
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={prevSkill}
              className={`p-3 rounded-full transition-all duration-300 border cursor-none ${
                isDarkMode
                  ? "bg-red-900/20 hover:bg-red-900/40 border-red-800/30"
                  : "bg-gray-100 hover:bg-gray-200 border-gray-300/50"
              }`}
            >
              <ChevronLeft size={24} />
            </button>
            <div className="text-center flex-1 mx-8">
              <div
                className={`mb-4 flex justify-center ${
                  isDarkMode ? "text-red-400" : "text-gray-700"
                }`}
              >
                {skills[currentSkill].icon}
              </div>
              <h3
                className={`text-2xl font-bold mb-4 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {skills[currentSkill].name}
              </h3>
              <div
                className={`w-full rounded-full h-3 mb-4 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-200"
                }`}
              >
                <div
                  className={`h-3 rounded-full bg-gradient-to-r ${skills[currentSkill].color} transition-all duration-1000 ease-out`}
                  style={{ width: `${skills[currentSkill].level}%` }}
                ></div>
              </div>
              <span
                className={`font-semibold text-xl ${
                  isDarkMode ? "text-red-400" : "text-gray-800"
                }`}
              >
                {skills[currentSkill].level}%
              </span>
            </div>
            <button
              onClick={nextSkill}
              className={`p-3 rounded-full transition-all duration-300 border cursor-none ${
                isDarkMode
                  ? "bg-red-900/20 hover:bg-red-900/40 border-red-800/30"
                  : "bg-gray-100 hover:bg-gray-200 border-gray-300/50"
              }`}
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="flex justify-center space-x-2">
            {skills.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSkill(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-none ${
                  index === currentSkill
                    ? isDarkMode
                      ? "bg-red-500"
                      : "bg-gray-800"
                    : isDarkMode
                    ? "bg-gray-600"
                    : "bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
        {/* Languages */}
        <div className="mt-16">
          <h3
            className={`text-3xl font-bold text-center mb-8 ${
              isDarkMode
                ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
            }`}
          >
            {t("skills.languagesTitle")}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className={`backdrop-blur-lg rounded-2xl p-6 border text-center transform hover:scale-105 transition-all duration-300 ${
                  isDarkMode
                    ? "bg-black/30 border-red-900/30"
                    : "bg-white/60 border-gray-200/70"
                }`}
              >
                <div className="mb-4 flex justify-center">{lang.icon}</div>
                <h4
                  className={`text-xl font-bold mb-2 ${
                    isDarkMode
                      ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                      : "bg-gradient-to-r from-red-800/60 via-red-900/90 to-red-800/60 text-transparent bg-clip-text"
                  }`}
                >
                  {lang.name}
                </h4>
                <p
                  className={
                    isDarkMode
                      ? "bg-gradient-to-r from-red-100/80 via-red-200/60 to-red-100/80 text-transparent bg-clip-text"
                      : "text-gray-700"
                  }
                >
                  {lang.level}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
