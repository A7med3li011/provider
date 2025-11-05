import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { Globe } from "lucide-react";
import { motion } from "framer-motion";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  // Update document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="relative inline-flex items-center bg-gray-100 rounded-full p-1">
      <Globe className="absolute left-3 w-4 h-4 text-gray-500 pointer-events-none" />

      <motion.button
        onClick={() => changeLanguage("en")}
        className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all pl-8 ${
          i18n.language === "en"
            ? "text-white"
            : "text-gray-600 hover:text-gray-900"
        }`}
        whileTap={{ scale: 0.95 }}
      >
        {i18n.language === "en" && (
          <motion.div
            layoutId="activeLanguage"
            className="absolute inset-0 bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] rounded-full shadow-md"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <span className="relative z-10">EN</span>
      </motion.button>

      <motion.button
        onClick={() => changeLanguage("ar")}
        className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
          i18n.language === "ar"
            ? "text-white"
            : "text-gray-600 hover:text-gray-900"
        }`}
        whileTap={{ scale: 0.95 }}
      >
        {i18n.language === "ar" && (
          <motion.div
            layoutId="activeLanguage"
            className="absolute inset-0 bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] rounded-full shadow-md"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <span className="relative z-10">AR</span>
      </motion.button>
    </div>
  );
};

export default LanguageSwitcher;
