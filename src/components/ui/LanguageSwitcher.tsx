'use client';

import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { SUPPORTED_LANGUAGES } from '@/lib/constants';

export default function LanguageSwitcher() {
  const { state, setLanguage } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fermer le dropdown au clic externe
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Trouver la langue actuelle
  const currentLanguage =
    SUPPORTED_LANGUAGES.find((l) => l.code === state.language) ||
    SUPPORTED_LANGUAGES[0];

  // Changer de langue
  const handleLanguageChange = (languageCode: string) => {
    setLanguage(languageCode);
    setIsOpen(false);

    // Feedback visuel
    const element = document.getElementById('language-confirmation');
    if (element) {
      element.classList.add('animate-pulse');
      setTimeout(() => element.classList.remove('animate-pulse'), 600);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bouton du sélecteur */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-1 rounded-lg 
                 hover:bg-white/20 transition-colors duration-200 
                 group focus:ring-2 focus:ring-white/50"
        aria-label={`Langue: ${currentLanguage.name}. Cliquer pour changer`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {/* Drapeau de la langue */}
        <span className="text-base" id="language-confirmation">
          {currentLanguage.flag}
        </span>

        {/* Code de la langue - masqué sur mobile */}
        <span className="hidden sm:inline text-white/90 text-sm font-medium uppercase">
          {currentLanguage.code}
        </span>

        {/* Flèche indicateur */}
        <svg
          className={`w-4 h-4 text-white/70 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown des langues */}
      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl 
                     shadow-2xl border border-gray-200 z-50 animate-fade-in"
        >
          {/* En-tête */}
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm mb-1">
              Choisir la langue
            </h3>
            <p className="text-gray-600 text-xs">Interface et contenu</p>
          </div>

          {/* Liste des langues */}
          <div className="p-2">
            {SUPPORTED_LANGUAGES.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg 
                         transition-all duration-200 group ${
                           state.language === language.code
                             ? 'bg-blue-50 border border-blue-200'
                             : 'hover:bg-gray-50'
                         }`}
              >
                {/* Drapeau */}
                <span className="text-xl">{language.flag}</span>

                {/* Informations de la langue */}
                <div className="flex-1 text-left">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`font-medium text-sm ${
                        state.language === language.code
                          ? 'text-blue-600'
                          : 'text-gray-900'
                      }`}
                    >
                      {language.name}
                    </span>
                    {state.language === language.code && (
                      <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                        Actuelle
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 uppercase">
                    {language.code}
                  </div>
                </div>

                {/* Indicateur de sélection */}
                {state.language === language.code && (
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>

          {/* Message de statut */}
          <div className="p-3 bg-gray-50 rounded-b-xl border-t border-gray-200">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Plus de langues bientôt</span>
              <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                🌍
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
