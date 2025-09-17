import React from "react";
import { useTranslation } from "react-i18next";

const Footer = ({ isDarkMode }) => {
  const { t } = useTranslation();
  return (
    <footer
      className={`py-8 text-center border-t ${
        isDarkMode
          ? "text-gray-400 border-red-900/30"
          : "text-gray-600 border-red-200/50"
      }`}
    >
      <p>&copy; {t('footer.rights')}</p>
    </footer>
  );
};

export default Footer; 