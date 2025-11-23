'use client';

import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';

interface CartIconProps {
  onClick?: () => void;
}

export default function CartIcon({ onClick }: CartIconProps) {
  const { state, getCartTotal } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const prevCountRef = useRef(state.cart.length);

  // Animation du compteur quand le panier change
  useEffect(() => {
    if (state.cart.length !== prevCountRef.current) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 600);
      prevCountRef.current = state.cart.length;
      return () => clearTimeout(timer);
    }
  }, [state.cart.length]);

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

  // Calculer le total du panier
  const cartTotal = getCartTotal();
  const itemCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Produits récents (derniers ajouts)
  const recentItems = state.cart.slice(-2).reverse();

  const handleCartClick = () => {
    if (onClick) {
      onClick();
    } else if (state.cart.length > 0) {
      setIsOpen(!isOpen);
    } else {
      // Rediriger vers la page panier si vide
      window.location.href = '/cart';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bouton panier */}
      <button
        onClick={handleCartClick}
        className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 group focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={`Panier: ${itemCount} article${itemCount !== 1 ? 's' : ''}`}
        aria-expanded={isOpen}
      >
        {/* Icône panier */}
        <svg
          className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m5.5 0a2 2 0 100-4 2 2 0 000 4zm-8 0a2 2 0 100-4 2 2 0 000 4z"
          />
        </svg>

        {/* Badge compteur */}
        {itemCount > 0 && (
          <span
            className={`
              absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-orange-500 
              text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center
              transform transition-all duration-300
              ${isAnimating ? 'scale-125 animate-pulse' : 'scale-100'}
              border-2 border-white shadow-sm
            `}
          >
            {itemCount > 99 ? '99+' : itemCount}
          </span>
        )}

        {/* Effet de halo au survol */}
        <div className="absolute inset-0 rounded-lg bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
      </button>

      {/* Dropdown panier */}
      {isOpen && state.cart.length > 0 && (
        <div className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 animate-fade-in">
          {/* En-tête */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 text-lg">
                Votre Panier
              </h3>
              <span className="bg-blue-100 text-blue-600 text-sm px-2 py-1 rounded-full">
                {itemCount} article{itemCount !== 1 ? 's' : ''}
              </span>
            </div>
            <p className="text-gray-600 text-sm mt-1">
              Total:{' '}
              <span className="font-semibold text-green-600">
                {formatPrice(cartTotal, state.currency)}
              </span>
            </p>
          </div>

          {/* Liste des articles récents */}
          <div className="max-h-64 overflow-y-auto p-2">
            {recentItems.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                {/* Image du produit */}
                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  {item.product.images && item.product.images.length > 0 ? (
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <span className="text-gray-400 text-lg">📦</span>
                  )}
                </div>

                {/* Informations du produit */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-sm truncate group-hover:text-blue-600">
                    {item.product.name}
                  </h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-gray-600 text-sm">
                      {formatPrice(item.product.price, state.currency)}
                    </span>
                    <span className="text-gray-400">×</span>
                    <span className="text-gray-600 text-sm font-medium">
                      {item.quantity}
                    </span>
                  </div>
                  {item.selectedColor && (
                    <div className="text-xs text-gray-500 mt-1">
                      Couleur: {item.selectedColor}
                    </div>
                  )}
                </div>

                {/* Sous-total */}
                <div className="text-right">
                  <div className="font-semibold text-gray-900 text-sm">
                    {formatPrice(
                      item.product.price * item.quantity,
                      state.currency
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Message si plus d'articles */}
            {state.cart.length > 2 && (
              <div className="text-center py-3">
                <span className="text-gray-500 text-sm">
                  +{state.cart.length - 2} autre
                  {state.cart.length - 2 !== 1 ? 's' : ''} article
                  {state.cart.length - 2 !== 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
            <div className="space-y-3">
              {/* Barre de progression livraison gratuite */}
              {cartTotal < 50000 && (
                <div className="bg-white rounded-lg p-3 border border-gray-200">
                  <div className="flex justify-between text-xs text-gray-600 mb-2">
                    <span>Livraison gratuite à 50,000 {state.currency}</span>
                    <span>
                      {formatPrice(50000 - cartTotal, state.currency)} restant
                      {50000 - cartTotal !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min((cartTotal / 50000) * 100, 100)}%`,
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Boutons d'action */}
              <div className="flex space-x-2">
                <Link
                  href="/cart"
                  className="flex-1 btn-secondary text-center py-2 text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  Voir le panier
                </Link>
                <Link
                  href="/checkout"
                  className="flex-1 btn-primary text-center py-2 text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  Commander
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tooltip pour panier vide */}
      {state.cart.length === 0 && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
          <div className="text-center">
            <div className="text-gray-400 text-3xl mb-2">🛒</div>
            <h4 className="font-semibold text-gray-900 text-sm mb-1">
              Panier vide
            </h4>
            <p className="text-gray-600 text-xs">
              Ajoutez des produits pour les voir ici
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
