"use client";

import Image from "next/image";
import { useState } from "react";
import { buttonLanguage, buttonSelectLanguage } from "../src/buttons";
import { languagesDivDropdown } from "../src/divs";
import { languageSpanArrow } from "../src/spans";
import { Language } from "@/src/i18n/translations";

type LanguageSelectorProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

const languages = {
  en: {
    code: "EN",
    name: "English",
    flag: "/flags/uk.svg",
  },

  de: {
    code: "DE",
    name: "Deutsch",
    flag: "/flags/de.svg",
  },
};

export const FlagProps = {
  width: 15,
  height: 15,
  className: "rounded-sm object-cover",
};

export default function LanguageSelector({language, onLanguageChange,}: LanguageSelectorProps)
 {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentLanguage = languages[language];
  const selectLanguage = (newLanguage: Language) => {onLanguageChange(newLanguage); setMenuOpen(false);
};

  return (
    <div className="fixed right-3 top-3 z-50 md:right-[30px] md:top-[30px]">
      {/* Main Button */}
      <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} className={buttonLanguage}
      >
        {/* Current flag */}
        <Image src={currentLanguage.flag} alt={currentLanguage.name} {...FlagProps}/>

        {/* EN / DE */}
        <span>{currentLanguage.code}</span>

        {/* Arrow */}
        <span className={languageSpanArrow(menuOpen)}>▼</span>
      </button>

      {/* Dropdown */}
      {menuOpen && (
        <div className={languagesDivDropdown}>

          {/* English */}
            <button type="button" onClick={() => selectLanguage("en")} className={buttonSelectLanguage}>
            <Image src="/flags/uk.svg" alt="Deutsch" {...FlagProps} /> <span>English</span>
            </button>

          {/* German */}
            <button type="button" onClick={() => selectLanguage("de")} className={buttonSelectLanguage}>
            <Image src="/flags/de.svg" alt="Deutsch" {...FlagProps} /> <span>Deutsch</span>
            </button>
        </div>
      )}
    </div>
  );
}