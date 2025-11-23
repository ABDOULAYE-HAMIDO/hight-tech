'use client';

import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { User } from '@/types';

interface UserMenuProps {
  onAction?: () => void;
}

// Données utilisateur simulées (seront remplacées par l'authentification)
const mockUser: User = {
  id: '1',
  email: 'client@example.com',
  firstName: 'Jean',
  lastName: 'Dupont',
  phone: '+221 77 123 45 67',
  avatar: '/images/avatars/user1.jpg',
  addresses: [],
  preferredCurrency: 'XOF',
  preferredLanguage: 'fr',
  role: 'user',
  createdAt: new Date('2024-01-15'),
  updatedAt: new Date(),
};

export default function UserMenu({ onAction }: UserMenuProps) {
  const { state, setUser } = useApp();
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

  // Simulation de connexion/déconnexion
  const handleLogin = () => {
    setUser(mockUser);
    setIsOpen(false);
    onAction?.();
  };

  const handleLogout = () => {
    setUser(null);
    setIsOpen(false);
    onAction?.();
  };

  const handleMenuAction = () => {
    setIsOpen(false);
    onAction?.();
  };

  const user = state.user;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bouton utilisateur */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 group focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={user ? `Menu de ${user.firstName}` : 'Menu utilisateur'}
        aria-expanded={isOpen}
      >
        {/* Avatar ou icône utilisateur */}
        {user ? (
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
            {user.firstName[0]}
            {user.lastName[0]}
          </div>
        ) : (
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 group-hover:text-blue-600 transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
        )}

        {/* Nom utilisateur (masqué sur mobile) */}
        {user && (
          <span className="hidden sm:block text-gray-700 text-sm font-medium max-w-20 truncate">
            {user.firstName}
          </span>
        )}

        {/* Flèche indicateur */}
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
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

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 animate-fade-in">
          {user ? (
            // Menu utilisateur connecté
            <>
              {/* En-tête profil */}
              <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {user.firstName[0]}
                    {user.lastName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">
                      {user.firstName} {user.lastName}
                    </h3>
                    <p className="text-gray-600 text-xs truncate">
                      {user.email}
                    </p>
                    <div className="flex items-center space-x-1 mt-1">
                      <span className="bg-green-100 text-green-600 text-xs px-2 py-0.5 rounded-full">
                        ✅ Vérifié
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation principale */}
              <div className="p-2">
                <Link
                  href="/profile"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                  onClick={handleMenuAction}
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      Mon Profil
                    </div>
                    <div className="text-gray-500 text-xs">
                      Informations personnelles
                    </div>
                  </div>
                </Link>

                <Link
                  href="/orders"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                  onClick={handleMenuAction}
                >
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      Mes Commandes
                    </div>
                    <div className="text-gray-500 text-xs">
                      Historique et suivi
                    </div>
                  </div>
                </Link>

                <Link
                  href="/wishlist"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                  onClick={handleMenuAction}
                >
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-600">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      Favoris
                    </div>
                    <div className="text-gray-500 text-xs">
                      Produits sauvegardés
                    </div>
                  </div>
                </Link>

                <Link
                  href="/addresses"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                  onClick={handleMenuAction}
                >
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      Adresses
                    </div>
                    <div className="text-gray-500 text-xs">
                      Livraison et facturation
                    </div>
                  </div>
                </Link>
              </div>

              {/* Section séparatrice */}
              <div className="border-t border-gray-100 my-2"></div>

              {/* Actions secondaires */}
              <div className="p-2">
                <Link
                  href="/settings"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                  onClick={handleMenuAction}
                >
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      Paramètres
                    </div>
                    <div className="text-gray-500 text-xs">
                      Préférences et confidentialité
                    </div>
                  </div>
                </Link>

                <Link
                  href="/help"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                  onClick={handleMenuAction}
                >
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      Aide & Support
                    </div>
                    <div className="text-gray-500 text-xs">FAQ et contact</div>
                  </div>
                </Link>
              </div>

              {/* Déconnexion */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 p-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  <span className="font-medium text-sm">Déconnexion</span>
                </button>
              </div>
            </>
          ) : (
            // Menu utilisateur non connecté
            <>
              <div className="p-6 text-center border-b border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">
                  Bienvenue !
                </h3>
                <p className="text-gray-600 text-sm">
                  Connectez-vous pour accéder à votre compte et gérer vos
                  commandes.
                </p>
              </div>

              <div className="p-4 space-y-3">
                <button
                  onClick={handleLogin}
                  className="w-full btn-primary text-center py-3"
                >
                  Se connecter
                </button>

                <Link
                  href="/register"
                  className="w-full btn-secondary text-center py-3 block"
                  onClick={handleMenuAction}
                >
                  Créer un compte
                </Link>
              </div>

              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
                <div className="text-center text-xs text-gray-500">
                  <p>Nouveau client ?</p>
                  <p className="mt-1">
                    <strong>10% de réduction</strong> sur votre première
                    commande
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
