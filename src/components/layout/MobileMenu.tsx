'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { MAIN_CATEGORIES } from '@/lib/constants';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onItemClick: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
  onItemClick,
}: MobileMenuProps) {
  const { state, setCurrency, setLanguage } = useApp();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  if (!isOpen) return null;

  // Gestion du clic sur un élément
  const handleItemClick = () => {
    onItemClick();
    onClose();
  };

  // Gestion des catégories
  const handleCategoryClick = (categorySlug: string) => {
    if (activeCategory === categorySlug) {
      setActiveCategory(null);
    } else {
      setActiveCategory(categorySlug);
    }
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu principal */}
      <div className="absolute top-0 left-0 bottom-0 w-80 bg-white shadow-2xl transform transition-transform duration-300 overflow-y-auto">
        {/* En-tête */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="font-bold text-white">HT</span>
            </div>
            <span className="font-bold text-lg">HT-Global</span>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            aria-label="Fermer le menu"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Profil utilisateur rapide */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          {state.user ? (
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                {state.user.firstName[0]}
                {state.user.lastName[0]}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">
                  {state.user.firstName} {state.user.lastName}
                </div>
                <div className="text-sm text-gray-600">{state.user.email}</div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-gray-600 text-sm">
                Connectez-vous pour accéder à votre compte
              </p>
              <div className="flex space-x-2">
                <Link
                  href="/login"
                  className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg font-semibold text-sm"
                  onClick={handleItemClick}
                >
                  Connexion
                </Link>
                <Link
                  href="/register"
                  className="flex-1 border border-blue-600 text-blue-600 text-center py-2 rounded-lg font-semibold text-sm"
                  onClick={handleItemClick}
                >
                  Inscription
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Navigation principale */}
        <div className="p-4 space-y-1">
          <Link
            href="/"
            className="flex items-center space-x-3 p-3 rounded-lg bg-blue-50 text-blue-600 font-semibold"
            onClick={handleItemClick}
          >
            <span>🏠</span>
            <span>Accueil</span>
          </Link>

          <Link
            href="/flash-deals"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={handleItemClick}
          >
            <span>🔥</span>
            <span>Promotions Flash</span>
            <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              Nouveau
            </span>
          </Link>

          <Link
            href="/new-arrivals"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={handleItemClick}
          >
            <span>🆕</span>
            <span>Nouveautés</span>
          </Link>

          <Link
            href="/best-sellers"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={handleItemClick}
          >
            <span>⭐</span>
            <span>Meilleures Ventes</span>
          </Link>
        </div>

        {/* Catégories avec accordéon */}
        <div className="border-t border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 text-lg mb-3">
              Catégories
            </h3>
            <div className="space-y-1">
              {MAIN_CATEGORIES.map((category) => (
                <div key={category.slug}>
                  <button
                    onClick={() => handleCategoryClick(category.slug)}
                    className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">
                        {category.name.split(' ')[0]}
                      </span>
                      <span className="font-medium text-gray-900">
                        {category.name.split(' ').slice(1).join(' ')}
                      </span>
                    </div>
                    <svg
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                        activeCategory === category.slug ? 'rotate-180' : ''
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

                  {/* Sous-catégories */}
                  {activeCategory === category.slug && (
                    <div className="ml-6 space-y-1 animate-fade-in">
                      {category.subcategories.map((subcategory) => (
                        <Link
                          key={subcategory.slug}
                          href={`/categories/${category.slug}/${subcategory.slug}`}
                          className="block p-2 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-600"
                          onClick={handleItemClick}
                        >
                          {subcategory.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compte et commandes */}
        {state.user && (
          <div className="border-t border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 text-lg mb-3">
              Mon Compte
            </h3>
            <div className="space-y-1">
              {[
                { href: '/profile', icon: '👤', label: 'Mon Profil' },
                { href: '/orders', icon: '📦', label: 'Mes Commandes' },
                { href: '/wishlist', icon: '❤️', label: 'Favoris' },
                { href: '/addresses', icon: '🏠', label: 'Adresses' },
                { href: '/settings', icon: '⚙️', label: 'Paramètres' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
                  onClick={handleItemClick}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Paramètres rapides */}
        <div className="border-t border-gray-200 p-4">
          <h3 className="font-semibold text-gray-900 text-lg mb-3">
            Paramètres
          </h3>

          {/* Devise */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Devise
              </label>
              <select
                value={state.currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="XOF">CFA XOF</option>
                <option value="XAF">FCFA XAF</option>
                <option value="NGN">Naira NGN</option>
                <option value="MAD">Dirham MAD</option>
                <option value="USD">Dollar USD</option>
                <option value="EUR">Euro EUR</option>
              </select>
            </div>

            {/* Langue */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Langue
              </label>
              <select
                value={state.language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="fr">🇫🇷 Français</option>
                <option value="en">🇬🇧 English</option>
              </select>
            </div>
          </div>
        </div>

        {/* Support et aide */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="space-y-3">
            <Link
              href="/help"
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white transition-colors"
              onClick={handleItemClick}
            >
              <span>❓</span>
              <span>Centre d'Aide</span>
            </Link>

            <Link
              href="/contact"
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white transition-colors"
              onClick={handleItemClick}
            >
              <span>📞</span>
              <span>Contactez-nous</span>
            </Link>
          </div>

          {/* Informations légales */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <Link href="/terms" onClick={handleItemClick}>
                Conditions
              </Link>
              <Link href="/privacy" onClick={handleItemClick}>
                Confidentialité
              </Link>
              <Link href="/cookies" onClick={handleItemClick}>
                Cookies
              </Link>
              <Link href="/legal" onClick={handleItemClick}>
                Mentions légales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
