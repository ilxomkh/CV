import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";


const Navigation = ({ isDarkMode, toggleTheme }) => {
  const { t } = useTranslation();
  return (
    <nav
      className={`fixed top-0 w-full backdrop-blur-md z-45 border-b transition-all duration-500 ${
        isDarkMode
          ? "bg-black/20 border-red-900/30"
          : "bg-white/70 border-red-200/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent cursor-none">
            IK
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            {["home", "about", "skills", "education", "contacts"].map(
              (key) => (
                <a
                  key={key}
                  href={`#${t(`nav.${key}`).toLowerCase()}`}
                  className={`hover:text-red-500 transition-colors duration-300 relative group cursor-none ${
                    isDarkMode ? "text-white" : "text-black"
                  }`}
                >
                  {t(`nav.${key}`)}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-700 group-hover:w-full transition-all duration-300"></span>
                </a>
              )
            )}
            <LanguageSwitcher />
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 cursor-none ${
                isDarkMode
                  ? "bg-red-900/30 hover:bg-red-900/50 text-red-400"
                  : "bg-red-100 hover:bg-red-200 text-red-600"
              }`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation; 