import React from "react";
import { Phone, Mail, Github, Linkedin } from "lucide-react";
import { FaTelegramPlane, FaInstagram } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const ContactSection = ({ isDarkMode }) => {
  const { t } = useTranslation();
  return (
    <section id="контакты" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2
          className={`text-4xl  font-bold text-center mb-16 bg-clip-text text-transparent ${
            isDarkMode
              ? "bg-gradient-to-r from-white to-red-400"
              : "bg-gradient-to-r from-black to-red-600"
          }`}
        >
          {t('contacts.title')}
        </h2>
        <div
          className={`backdrop-blur-lg rounded-3xl p-8 border shadow-md shadow-red-600/20 ${
            isDarkMode
              ? "bg-black/30 border-red-900/30"
              : "bg-white/60 border-red-200/50"
          }`}
        >
          <p className={`text-xl mb-8 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
            {t('contacts.ready')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-8">
            <a
              href="tel:+998998514993"
              className={`flex items-center justify-center space-x-3 px-6 py-4 rounded-2xl border transition-all duration-300 transform hover:scale-105 cursor-none ${
                isDarkMode
                  ? "bg-red-900/20 hover:bg-red-900/40 border-red-800/30"
                  : "bg-red-100 hover:bg-red-200 border-red-300/50"
              }`}
            >
              <Phone size={24} />
              <span>+99899 851 4993</span>
            </a>
            <a
              href="mailto:ilkhomjon.khamdamov02@gmail.com"
              className={`flex items-center justify-center space-x-3 px-6 py-4 rounded-2xl border transition-all duration-300 transform hover:scale-105 cursor-none ${
                isDarkMode
                  ? "bg-red-800/20 hover:bg-red-800/40 border-red-700/30"
                  : "bg-red-200 hover:bg-red-300 border-red-400/50"
              }`}
            >
              <Mail size={24} />
              <span>Email</span>
            </a>
          </div>
          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/ilxomkh"
              className={`p-4 rounded-full transition-all duration-300 transform hover:scale-110 border cursor-none ${
                isDarkMode
                  ? "bg-gray-800 hover:bg-red-900/20 border-gray-700 hover:border-red-800"
                  : "bg-white hover:bg-red-50 border-gray-300 hover:border-red-400"
              }`}
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/ilkhom-khamdamov-7692a8375/"
              className={`p-4 rounded-full transition-all duration-300 transform hover:scale-110 border cursor-none ${
                isDarkMode
                  ? "bg-gray-800 hover:bg-red-900/20 border-gray-700 hover:border-red-800"
                  : "bg-white hover:bg-red-50 border-gray-300 hover:border-red-400"
              }`}
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://t.me/ilxom_kh"
              className={`p-4 rounded-full transition-all duration-300 transform hover:scale-110 border cursor-none ${
                isDarkMode
                  ? "bg-gray-800 hover:bg-red-900/20 border-gray-700 hover:border-red-800"
                  : "bg-white hover:bg-red-50 border-gray-300 hover:border-red-400"
              }`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTelegramPlane size={24} />
            </a>
            <a
              href="https://instagram.com/ilxom_khb"
              className={`p-4 rounded-full transition-all duration-300 transform hover:scale-110 border cursor-none ${
                isDarkMode
                  ? "bg-gray-800 hover:bg-red-900/20 border-gray-700 hover:border-red-800"
                  : "bg-white hover:bg-red-50 border-gray-300 hover:border-red-400"
              }`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection; 