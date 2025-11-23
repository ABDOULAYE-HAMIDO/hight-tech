'use client';

import Link from 'next/link';
import { MAIN_CATEGORIES } from '@/lib/constants';
import { useApp } from '@/context/AppContext';

// Données supplémentaires pour les catégories
const CATEGORY_STATS = {
  electronique: { products: 12500, discount: 30 },
  electromenager: { products: 8400, discount: 25 },
  'mode-accessoires': { products: 15600, discount: 40 },
  'auto-moto': { products: 5200, discount: 20 },
  'jeux-loisirs': { products: 6800, discount: 35 },
  'beaute-sante': { products: 9200, discount: 28 },
};

export default function CategoryGrid() {
  const { state } = useApp();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {MAIN_CATEGORIES.map((category, index) => {
        const stats =
          CATEGORY_STATS[category.slug as keyof typeof CATEGORY_STATS];

        return (
          <Link
            key={category.slug}
            href={`/categories/${category.slug}`}
            className="card-category group relative overflow-hidden transform transition-all duration-500 hover:scale-105"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Fond avec dégradé */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 group-hover:from-blue-50 group-hover:to-purple-50 transition-all duration-500"></div>

            {/* Élément décoratif */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-purple-500/5 rounded-full translate-y-8 -translate-x-8 group-hover:scale-150 transition-transform duration-500"></div>

            {/* Contenu */}
            <div className="relative z-10 text-center">
              {/* Icône/Emoji de la catégorie */}
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300">
                {category.name.split(' ')[0]}
              </div>

              {/* Nom de la catégorie */}
              <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors duration-200">
                {category.name.split(' ').slice(1).join(' ')}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {category.description}
              </p>

              {/* Statistiques */}
              <div className="flex items-center justify-center space-x-4 text-xs text-gray-500 mb-3">
                <span className="flex items-center space-x-1">
                  <span>📦</span>
                  <span>{stats.products.toLocaleString()}+</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span>💰</span>
                  <span>Jusqu'à -{stats.discount}%</span>
                </span>
              </div>

              {/* Badge promotion */}
              <div className="inline-flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                <span>⚡</span>
                <span>Promotions</span>
              </div>

              {/* Indicateur de hover */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center space-x-1 text-blue-600 text-sm font-medium">
                  <span>Explorer</span>
                  <span>→</span>
                </div>
              </div>
            </div>

            {/* Effet de bordure au survol */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-200 transition-all duration-300"></div>
          </Link>
        );
      })}

      {/* Carte "Voir tout" */}
      <Link
        href="/categories"
        className="card-category group relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 hover:border-blue-300 transition-all duration-300"
      >
        <div className="text-center h-full flex flex-col items-center justify-center p-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-2xl flex items-center justify-center text-2xl text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-400 transition-all duration-300">
            ➕
          </div>
          <h3 className="font-semibold text-gray-700 text-lg mb-2 group-hover:text-blue-600">
            Toutes Catégories
          </h3>
          <p className="text-gray-500 text-sm">
            Découvrez notre catalogue complet
          </p>
          <div className="mt-4 text-blue-500 group-hover:text-blue-600 transition-colors">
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </Link>
    </div>
  );
}
