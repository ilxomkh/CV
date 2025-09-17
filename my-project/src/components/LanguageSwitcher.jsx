import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const LanguageSwitcher = ({ isDarkMode }) => {
  const { i18n } = useTranslation();
  const [isAnimating, setIsAnimating] = useState(false);

  const languages = [
    { code: "uz", label: "UZ", name: "O'zbek" },
    { code: "uzcryl", label: "ЎЗ", name: "Ўзбек" },
    { code: "ru", label: "RU", name: "Русский" },
    { code: "eng", label: "EN", name: "English" },
  ];

  const currentIndex = languages.findIndex(
    (lang) => lang.code === i18n.language
  );
  const currentLang = languages[currentIndex] || languages[0];

  const handleLanguageSwitch = () => {
    if (isAnimating) return;

    setIsAnimating(true);
    const nextIndex = (currentIndex + 1) % languages.length;
    const nextLang = languages[nextIndex];

    // Добавляем небольшую задержку для анимации
    setTimeout(() => {
      i18n.changeLanguage(nextLang.code);
      setIsAnimating(false);
    }, 150);
  };

  return (
    <div className="relative group">
      {/* Main Button */}
      <button
        onClick={handleLanguageSwitch}
        className={`p-2 rounded-lg w-full transition-all duration-300 flex items-center justify-center gap-2 hover:scale-110 cursor-none ${
          isDarkMode
            ? "bg-gradient-to-r from-red-500/10 to-red-600/10"
            : "bg-gradient-to-r from-red-400/10 to-red-500/10"
        }`}
      >
        {/* Globe Icon */}
        <Globe size={20} className="stroke-red-500 transition-all duration-300" />

        {/* Language Text */}
        <span
          className={`
          font-medium text-sm transition-all duration-300
          ${isAnimating ? "" : ""}
        `}
        >
          {currentLang.label}
        </span>

        {/* Animated Background */}
        <div
          className={`
          absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100
          transition-opacity duration-300
          ${
            isDarkMode
              ? "bg-gradient-to-r from-red-500/10 to-red-600/10"
              : "bg-gradient-to-r from-red-400/10 to-red-500/10"
          }
        `}
        ></div>
      </button>
    </div>
  );
};

export default LanguageSwitcher;
