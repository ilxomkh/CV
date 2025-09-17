import React from "react";
import { Calendar, MapPin, Phone, Mail, IdCard, Car } from "lucide-react";
import { useTranslation } from "react-i18next";

const AboutSection = ({ isDarkMode, isVisible, qualities }) => {
  const { t } = useTranslation();
  const qualitiesTitle = t('about.qualitiesTitle');
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        <h2
          className={`text-4xl md:text-5xl font-bold text-center mb-16 bg-clip-text text-transparent ${
            isDarkMode
              ? "bg-gradient-to-r from-white to-red-400"
              : "bg-gradient-to-r from-black to-red-600"
          }`}
        >
          {t('about.title')}
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible["about"]
                ? "translate-x-0 opacity-100"
                : "-translate-x-20 opacity-0"
            }`}
          >
            <div
              className={`backdrop-blur-lg rounded-3xl p-8 border shadow-md shadow-red-600/20 ${
                isDarkMode
                  ? "bg-black/30 border-red-900/30"
                  : "bg-white/60 border-red-200/50"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className={isDarkMode ? "text-red-400" : "text-red-600"} size={20} />
                  <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>03.12.2002</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className={isDarkMode ? "text-red-400" : "text-red-600"} size={20} />
                  <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{t('about.location')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className={isDarkMode ? "text-red-400" : "text-red-600"} size={20} />
                  <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>+99899 851 4993</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className={isDarkMode ? "text-red-400" : "text-red-600"} size={20} />
                  <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>ilkhomjon.khamdamov02@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible["about"]
                ? "translate-x-0 opacity-100"
                : "translate-x-20 opacity-0"
            }`}
          >
            <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? "text-red-400" : "text-red-600"}`}>{qualitiesTitle}</h3>
            <div className="grid grid-cols-2 gap-4">
              {qualities.map((quality) => (
                <div
                  key={quality}
                  className={`backdrop-blur-sm rounded-xl p-4 border transform hover:scale-105 transition-all duration-300 ${
                    isDarkMode
                      ? "bg-gradient-to-r from-red-900/20 to-black/20 border-red-800/30"
                      : "bg-gradient-to-r from-red-100/60 to-white/60 border-red-300/50"
                  }`}
                >
                  <span className={`font-medium ${isDarkMode ? "text-white" : "text-black"}`}>{quality}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-4">
              <h4 className={`text-xl font-bold ${isDarkMode ? "text-red-400" : "text-red-600"}`}>{t('about.extra')}</h4>
              <div className="flex flex-wrap gap-3">
                <span className={`px-4 py-2 rounded-full border flex items-center space-x-2 ${isDarkMode ? "bg-red-900/20 text-red-300 border-red-800/30" : "bg-red-100 text-red-700 border-red-300/50"}`}>
                  <IdCard size={16} />
                  <span>{t('about.driver')}</span>
                </span>
                <span className={`px-4 py-2 rounded-full border flex items-center space-x-2 ${isDarkMode ? "bg-red-800/20 text-red-400 border-red-700/30" : "bg-red-200 text-red-800 border-red-400/50"}`}>
                  <Car size={16} />
                  <span>{t('about.car')}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection; 