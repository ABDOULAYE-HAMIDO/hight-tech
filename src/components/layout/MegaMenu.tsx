'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { MAIN_CATEGORIES } from '@/lib/constants';
import { useApp } from '@/context/AppContext';

interface MegaMenuProps {
  onStateChange?: (isOpen: boolean) => void;
  onItemClick?: () => void;
}

export default function MegaMenu({
  onStateChange,
  onItemClick,
}: MegaMenuProps) {
  const { state, convertProductPrice, formatPrice } = useApp();
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<number | null>(
    null
  );
  const [megaMenuPosition, setMegaMenuPosition] = useState<'left' | 'center'>(
    'left'
  );
  const menuRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Effet pour notifier le parent de l'état du menu
  useEffect(() => {
    onStateChange?.(activeCategory !== null);
  }, [activeCategory, onStateChange]);

  // Effet pour fermer le menu au clic externe
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveCategory(null);
        setActiveSubcategory(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Effet pour calculer la position du mega menu
  useEffect(() => {
    if (activeCategory !== null && categoryRefs.current[activeCategory]) {
      const element = categoryRefs.current[activeCategory];
      if (element) {
        const rect = element.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const shouldCenter = rect.left > viewportWidth * 0.6;
        setMegaMenuPosition(shouldCenter ? 'center' : 'left');
      }
    }
  }, [activeCategory]);

  // Produits populaires simulés (seront remplacés par l'API)
  const popularProducts = [
    {
      id: '1',
      name: 'iPhone 15 Pro Max',
      price: 8500,
      image: '/images/products/iphone15.jpg',
      category: 'electronique',
    },
    {
      id: '2',
      name: 'Samsung Galaxy S24',
      price: 7200,
      image: '/images/products/galaxy-s24.jpg',
      category: 'electronique',
    },
    {
      id: '3',
      name: 'AirPods Pro 2',
      price: 1200,
      image: '/images/products/airpods-pro.jpg',
      category: 'electronique',
    },
  ];

  // Fonction pour gérer le hover sur une catégorie
  const handleCategoryEnter = (index: number) => {
    setActiveCategory(index);
    setActiveSubcategory(null);
  };

  // Fonction pour gérer le clic sur un élément
  const handleItemClick = () => {
    setActiveCategory(null);
    setActiveSubcategory(null);
    onItemClick?.();
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Barre de navigation principale */}
      <div className="flex items-center justify-between space-x-1">
        {/* Catégories principales */}
        <div className="flex items-center space-x-1 flex-1">
          {MAIN_CATEGORIES.map((category, index) => (
            <div
              key={category.slug}
              ref={(el) => (categoryRefs.current[index] = el)}
              className="relative"
              onMouseEnter={() => handleCategoryEnter(index)}
              onMouseLeave={() => {
                // Timeout pour permettre la transition vers les sous-menus
                setTimeout(() => {
                  if (activeSubcategory === null) {
                    setActiveCategory(null);
                  }
                }, 100);
              }}
            >
              {/* Bouton de catégorie */}
              <button
                className={`
                  flex items-center space-x-2 py-4 px-3 
                  rounded-lg transition-all duration-200 font-medium
                  ${
                    activeCategory === index
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }
                `}
                aria-expanded={activeCategory === index}
                aria-haspopup="true"
              >
                {/* Emoji de la catégorie */}
                <span className="text-lg">{category.name.split(' ')[0]}</span>

                {/* Nom de la catégorie - masqué sur mobile */}
                <span className="hidden lg:inline whitespace-nowrap">
                  {category.name.split(' ').slice(1).join(' ')}
                </span>

                {/* Flèche indicateur */}
                <svg
                  className={`
                    w-4 h-4 transition-transform duration-200
                    ${activeCategory === index ? 'rotate-180' : ''}
                  `}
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

              {/* Mega Menu Dropdown */}
              {activeCategory === index && (
                <div
                  className={`
                    absolute top-full mt-1 bg-white rounded-2xl 
                    shadow-2xl border border-gray-200 z-50 
                    overflow-hidden animate-fade-in
                    ${megaMenuPosition === 'center' ? 'right-0' : 'left-0'}
                    min-w-[800px] max-w-6xl
                  `}
                  onMouseEnter={() => setActiveCategory(index)}
                  onMouseLeave={() => {
                    setActiveCategory(null);
                    setActiveSubcategory(null);
                  }}
                >
                  <div className="p-8">
                    {/* En-tête du mega menu */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                      <h2 className="text-2xl font-bold text-gray-900">
                        {category.name}
                      </h2>
                      <Link
                        href={`/categories/${category.slug}`}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                        onClick={handleItemClick}
                      >
                        Voir tout ›
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-8">
                      {/* Colonnes des sous-catégories */}
                      {category.subcategories.map((subcategory, subIndex) => (
                        <div
                          key={subcategory.slug}
                          className="relative"
                          onMouseEnter={() => setActiveSubcategory(subIndex)}
                        >
                          {/* Titre de la sous-catégorie */}
                          <Link
                            href={`/categories/${category.slug}/${subcategory.slug}`}
                            className="block mb-4 group"
                            onClick={handleItemClick}
                          >
                            <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors border-b border-gray-100 pb-2">
                              {subcategory.name}
                            </h3>
                          </Link>

                          {/* Liste des items */}
                          <ul className="space-y-2 mb-4">
                            {subcategory.items.map((item, itemIndex) => (
                              <li key={itemIndex}>
                                <Link
                                  href={`/categories/${category.slug}/${
                                    subcategory.slug
                                  }?filter=${encodeURIComponent(
                                    item.toLowerCase()
                                  )}`}
                                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 block py-1 text-sm hover:translate-x-1 group/item"
                                  onClick={handleItemClick}
                                >
                                  <span className="group-hover/item:text-blue-600">
                                    {item}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>

                          {/* Produits populaires de la sous-catégorie */}
                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <h4 className="font-medium text-gray-900 mb-2 text-sm">
                              Populaire
                            </h4>
                            <div className="space-y-1">
                              {[
                                'Nouveautés',
                                'Meilleures Ventes',
                                'Promotions',
                              ].map((item) => (
                                <Link
                                  key={item}
                                  href={`/categories/${category.slug}/${
                                    subcategory.slug
                                  }?sort=${encodeURIComponent(
                                    item.toLowerCase()
                                  )}`}
                                  className="text-xs text-blue-600 hover:text-blue-800 transition-colors block hover:underline"
                                  onClick={handleItemClick}
                                >
                                  {item}
                                </Link>
                              ))}
                            </div>
                          </div>

                          {/* Sous-menu contextuel au hover */}
                          {activeSubcategory === subIndex && (
                            <div className="absolute left-full top-0 ml-4 bg-white p-6 rounded-xl shadow-xl border min-w-80 animate-slide-up">
                              {/* En-tête du sous-menu */}
                              <div className="flex items-center justify-between mb-4">
                                <h4 className="font-bold text-gray-900">
                                  🔥 En Vedette
                                </h4>
                                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                                  Populaire
                                </span>
                              </div>

                              {/* Produits en vedette */}
                              <div className="space-y-3 mb-4">
                                {popularProducts.slice(0, 2).map((product) => (
                                  <Link
                                    key={product.id}
                                    href={`/products/${product.id}`}
                                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group/product"
                                    onClick={handleItemClick}
                                  >
                                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                      <span className="text-gray-500 text-lg">
                                        📱
                                      </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="font-medium text-gray-900 text-sm truncate group-hover/product:text-blue-600">
                                        {product.name}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        {formatPrice(
                                          convertProductPrice(product.price),
                                          state.currency
                                        )}
                                      </div>
                                    </div>
                                  </Link>
                                ))}
                              </div>

                              {/* Bannière promotion */}
                              <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-4">
                                <div className="text-center">
                                  <div className="text-orange-600 text-sm font-bold mb-1">
                                    PROMOTION FLASH
                                  </div>
                                  <div className="text-xs text-gray-600 mb-2">
                                    Jusqu'à -50% sur {subcategory.name}
                                  </div>
                                  <Link
                                    href="/flash-deals"
                                    className="inline-block bg-orange-500 text-white px-3 py-1 rounded text-xs font-medium hover:bg-orange-600 transition-colors"
                                    onClick={handleItemClick}
                                  >
                                    Voir les offres
                                  </Link>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Bannière promotionnelle latérale */}
                      <div className="col-span-1">
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl border border-blue-200 p-6 h-full">
                          <div className="text-center">
                            {/* Icône promotion */}
                            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                              <span className="text-white text-2xl">%</span>
                            </div>

                            {/* Titre et description */}
                            <h3 className="font-bold text-gray-900 text-lg mb-2">
                              Soldes Spéciales
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">
                              Jusqu'à -70% sur l'électronique et gadgets
                            </p>

                            {/* Compte à rebours */}
                            <div className="bg-white rounded-lg p-3 mb-4 shadow-sm">
                              <div className="text-xs text-gray-500 mb-1">
                                Se termine dans
                              </div>
                              <div className="font-mono font-bold text-blue-600 text-lg">
                                02:15:33
                              </div>
                            </div>

                            {/* Bouton d'action */}
                            <Link
                              href="/flash-deals"
                              className="btn-primary w-full text-center"
                              onClick={handleItemClick}
                            >
                              Voir les offres
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Liens rapides supplémentaires */}
        <div className="hidden xl:flex items-center space-x-6">
          <Link
            href="/flash-deals"
            className="text-red-600 hover:text-red-700 font-medium text-sm flex items-center space-x-1"
            onClick={handleItemClick}
          >
            <span>🔥</span>
            <span>Promotions Flash</span>
          </Link>
          <Link
            href="/new-arrivals"
            className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center space-x-1"
            onClick={handleItemClick}
          >
            <span>🆕</span>
            <span>Nouveautés</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
