'use client'; // Composant client pour l'interactivité

import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import MegaMenu from './MegaMenu';
import SearchBar from '@/components/ui/SearchBar';
import CurrencySelector from '@/components/ui/CurrencySelector';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import CartIcon from '@/components/ui/CartIcon';
import UserMenu from '@/components/ui/UserMenu';
import MobileMenu from './MobileMenu';
import Link from 'next/link';

export default function Header() {
  const { state, toggleMenu } = useApp();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  // Effet pour détecter le scroll et ajouter un fond au header
  useEffect(() => {
    const handleScroll = () => {
      // Si scroll > 50px, on active l'état "scrolled"
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    // Ajoute l'écouteur d'événement de scroll
    window.addEventListener('scroll', handleScroll);

    // Nettoie l'écouteur quand le composant est démonté
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fonction pour fermer tous les menus
  const closeAllMenus = () => {
    setIsSearchOpen(false);
    setIsMegaMenuOpen(false);
  };

  return (
    <>
      {/* Header principal - sticky avec fond conditionnel */}
      <header
        className={`
          sticky top-0 z-50 transition-all duration-300
          ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200'
              : 'bg-white border-b border-gray-100'
          }
        `}
      >
        {/* Barre supérieure avec devise et langue */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-2 text-sm">
              {/* Message de livraison gratuite */}
              <div className="flex items-center space-x-2">
                <span className="hidden sm:inline">🚀</span>
                <span className="font-medium">
                  Livraison gratuite à partir de 50 000 XOF
                </span>
              </div>

              {/* Sélecteurs de devise et langue */}
              <div className="flex items-center space-x-4">
                <CurrencySelector />
                <div className="h-4 w-px bg-white/30"></div>
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>

        {/* Section principale du header */}
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo et bouton menu mobile */}
            <div className="flex items-center space-x-4 flex-1">
              {/* Bouton menu mobile - visible seulement sur mobile */}
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                onClick={toggleMenu}
                aria-label="Ouvrir le menu"
                aria-expanded={state.isMenuOpen}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              {/* Logo et nom du site */}
              <Link
                href="/"
                className="flex items-center space-x-3 group"
                onClick={closeAllMenus}
              >
                {/* Logo avec dégradé */}
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">HT</span>
                  </div>
                  {/* Effet de brillance sur le logo */}
                  <div className="absolute inset-0 bg-white/10 rounded-xl transform rotate-12"></div>
                </div>

                {/* Nom du site - caché sur mobile très petit */}
                <div className="hidden sm:block">
                  <div className="font-poppins font-bold text-2xl text-gray-900 leading-tight">
                    HT-Global
                  </div>
                  <div className="text-xs text-gray-500 font-medium tracking-wide">
                    Chine ⇄ Afrique
                  </div>
                </div>
              </Link>
            </div>

            {/* Barre de recherche - Centrée */}
            <div
              className={`
              transition-all duration-300
              ${
                isSearchOpen
                  ? 'flex-1 max-w-2xl mx-4'
                  : 'hidden lg:flex flex-1 max-w-2xl mx-4'
              }
            `}
            >
              <SearchBar
                onFocusChange={setIsSearchOpen}
                onSearch={() => closeAllMenus()}
              />
            </div>

            {/* Actions utilisateur */}
            <div className="flex items-center space-x-2 sm:space-x-4 flex-1 justify-end">
              {/* Bouton recherche mobile */}
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  setIsMegaMenuOpen(false);
                }}
                aria-label="Rechercher"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              {/* Menu utilisateur */}
              <div className="hidden sm:block">
                <UserMenu onAction={closeAllMenus} />
              </div>

              {/* Icône panier */}
              <CartIcon onClick={closeAllMenus} />

              {/* Indicateur de chargement (pour futur use) */}
              {/* {isLoading && (
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              )} */}
            </div>
          </div>
        </div>

        {/* Navigation avec Mega Menu */}
        <nav
          className={`
            border-t transition-all duration-300
            ${isScrolled ? 'border-gray-200' : 'border-gray-100'}
            ${isMegaMenuOpen ? 'bg-white shadow-lg' : 'bg-white'}
          `}
        >
          <div className="container mx-auto px-4">
            <MegaMenu
              onStateChange={setIsMegaMenuOpen}
              onItemClick={closeAllMenus}
            />
          </div>
        </nav>
      </header>

      {/* Menu mobile */}
      <MobileMenu
        isOpen={state.isMenuOpen}
        onClose={toggleMenu}
        onItemClick={closeAllMenus}
      />

      {/* Overlay pour fermer les menus au clic externe */}
      {(isSearchOpen || state.isMenuOpen) && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={closeAllMenus}
          aria-hidden="true"
        />
      )}
    </>
  );
}
