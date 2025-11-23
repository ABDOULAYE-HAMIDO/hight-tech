'use client';

import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { SUPPORTED_CURRENCIES } from '@/lib/constants';
import { formatPrice } from '@/lib/utils';

export default function CurrencySelector() {
  const { state, setCurrency } = useApp();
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

  // Trouver la devise actuelle
  const currentCurrency =
    SUPPORTED_CURRENCIES.find((c) => c.code === state.currency) ||
    SUPPORTED_CURRENCIES[0];

  // Changer de devise
  const handleCurrencyChange = (currencyCode: string) => {
    setCurrency(currencyCode);
    setIsOpen(false);

    // Animation de confirmation
    const element = document.getElementById('currency-confirmation');
    if (element) {
      element.classList.add('animate-bounce');
      setTimeout(() => element.classList.remove('animate-bounce'), 1000);
    }
  };

  // Exemple de prix pour démonstration
  const samplePrice = 8500; // Prix en CNY

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bouton du sélecteur */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-1 rounded-lg 
                 hover:bg-white/20 transition-colors duration-200 
                 group focus:ring-2 focus:ring-white/50"
        aria-label={`Devise: ${currentCurrency.name}. Cliquer pour changer`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {/* Symbole de la devise */}
        <span
          className="font-semibold text-white text-sm"
          id="currency-confirmation"
        >
          {currentCurrency.symbol}
        </span>

        {/* Code de la devise - masqué sur mobile */}
        <span className="hidden sm:inline text-white/90 text-sm font-medium">
          {currentCurrency.code}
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

      {/* Dropdown des devises */}
      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl 
                     shadow-2xl border border-gray-200 z-50 animate-fade-in"
        >
          {/* En-tête */}
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm mb-2">
              Choisir la devise
            </h3>
            <p className="text-gray-600 text-xs">
              Les prix seront convertis automatiquement
            </p>
          </div>

          {/* Liste des devises */}
          <div className="p-2 max-h-80 overflow-y-auto">
            {SUPPORTED_CURRENCIES.map((currency) => (
              <button
                key={currency.code}
                onClick={() => handleCurrencyChange(currency.code)}
                className={`w-full flex items-center justify-between p-3 rounded-lg 
                         transition-all duration-200 group ${
                           state.currency === currency.code
                             ? 'bg-blue-50 border border-blue-200'
                             : 'hover:bg-gray-50'
                         }`}
              >
                <div className="flex items-center space-x-3">
                  {/* Drapeau/icône du pays */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center 
                                text-sm font-bold ${
                                  state.currency === currency.code
                                    ? 'bg-blue-100 text-blue-600'
                                    : 'bg-gray-100 text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-600'
                                }`}
                  >
                    {currency.symbol}
                  </div>

                  {/* Informations de la devise */}
                  <div className="text-left">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`font-medium text-sm ${
                          state.currency === currency.code
                            ? 'text-blue-600'
                            : 'text-gray-900'
                        }`}
                      >
                        {currency.code}
                      </span>
                      {state.currency === currency.code && (
                        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                          Actuelle
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">{currency.name}</div>
                  </div>
                </div>

                {/* Exemple de prix */}
                <div className="text-right">
                  <div
                    className={`text-sm font-semibold ${
                      state.currency === currency.code
                        ? 'text-blue-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {formatPrice(samplePrice, currency.code)}
                  </div>
                  <div className="text-xs text-gray-400">Exemple</div>
                </div>
              </button>
            ))}
          </div>

          {/* Pied de page informatif */}
          <div className="p-3 bg-gray-50 rounded-b-xl border-t border-gray-200">
            <div className="flex items-center space-x-2 text-xs text-gray-600">
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Conversion automatique depuis le Yuan Chinois (CNY)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
