'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { formatPrice, convertPrice } from '@/lib/utils';

// Interface pour les deals flash
interface FlashDeal {
  id: string;
  name: string;
  description: string;
  originalPrice: number;
  discountPrice: number;
  discountPercentage: number;
  image: string;
  category: string;
  sold: number;
  total: number;
  endTime: Date;
  tags: string[];
}

// Données des deals flash (simulées)
const FLASH_DEALS: FlashDeal[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    description: 'Dernier flagship Apple avec camera avancée',
    originalPrice: 9500,
    discountPrice: 7600,
    discountPercentage: 20,
    image: '/images/products/iphone15-pro-max.jpg',
    category: 'Téléphones',
    sold: 45,
    total: 100,
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 heures
    tags: ['Nouveau', 'Limited'],
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Écran Dynamic AMOLED 2X, S-Pen inclus',
    originalPrice: 8200,
    discountPrice: 6560,
    discountPercentage: 20,
    image: '/images/products/galaxy-s24-ultra.jpg',
    category: 'Téléphones',
    sold: 78,
    total: 150,
    endTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 heures
    tags: ['Bestseller', 'AI'],
  },
  {
    id: '3',
    name: 'AirPods Pro 2ème Génération',
    description: 'Annulation de bruit active, son spatial',
    originalPrice: 1200,
    discountPrice: 840,
    discountPercentage: 30,
    image: '/images/products/airpods-pro2.jpg',
    category: 'Audio',
    sold: 120,
    total: 200,
    endTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 heures
    tags: ['Apple', 'Popular'],
  },
  {
    id: '4',
    name: 'MacBook Air M3 13"',
    description: 'Chip Apple M3, 8GB RAM, 256GB SSD',
    originalPrice: 12500,
    discountPrice: 10000,
    discountPercentage: 20,
    image: '/images/products/macbook-air-m3.jpg',
    category: 'Ordinateurs',
    sold: 23,
    total: 50,
    endTime: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 heures
    tags: ['Nouveau', 'M3'],
  },
  {
    id: '5',
    name: 'PlayStation 5 Slim',
    description: 'Console next-gen avec SSD ultra-rapide',
    originalPrice: 6800,
    discountPrice: 5440,
    discountPercentage: 20,
    image: '/images/products/ps5-slim.jpg',
    category: 'Gaming',
    sold: 89,
    total: 120,
    endTime: new Date(Date.now() + 12 * 60 * 60 * 1000), // 12 heures
    tags: ['Gaming', 'Exclusive'],
  },
  {
    id: '6',
    name: 'Smart TV Samsung 4K 55"',
    description: 'Crystal UHD, Smart TV, HDR',
    originalPrice: 4500,
    discountPrice: 3150,
    discountPercentage: 30,
    image: '/images/products/samsung-tv-55.jpg',
    category: 'TV & Vidéo',
    sold: 34,
    total: 80,
    endTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 heures
    tags: ['4K', 'Smart'],
  },
];

export default function FlashDeals() {
  const { state, convertProductPrice } = useApp();
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: string }>({});
  const [currentSlide, setCurrentSlide] = useState(0);

  // Calcul du temps restant pour chaque deal
  useEffect(() => {
    const calculateTimeLeft = () => {
      const newTimeLeft: { [key: string]: string } = {};

      FLASH_DEALS.forEach((deal) => {
        const difference = deal.endTime.getTime() - Date.now();

        if (difference > 0) {
          const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((difference / 1000 / 60) % 60);
          const seconds = Math.floor((difference / 1000) % 60);

          newTimeLeft[deal.id] = `${hours.toString().padStart(2, '0')}:${minutes
            .toString()
            .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        } else {
          newTimeLeft[deal.id] = '00:00:00';
        }
      });

      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-slide pour le carrousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(FLASH_DEALS.length / 2));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Gestion du slide manuel
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(FLASH_DEALS.length / 2));
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + Math.ceil(FLASH_DEALS.length / 2)) %
        Math.ceil(FLASH_DEALS.length / 2)
    );
  };

  // Produits visibles dans le slide actuel
  const visibleDeals = FLASH_DEALS.slice(
    currentSlide * 2,
    currentSlide * 2 + 2
  );

  return (
    <div className="relative">
      {/* En-tête de section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full text-lg font-bold mb-4 animate-pulse">
          <span>⚡</span>
          <span>PROMOTIONS FLASH</span>
          <span>⚡</span>
        </div>

        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Offres{' '}
          <span className="text-gradient bg-gradient-to-r from-red-600 to-orange-600">
            Limitées
          </span>
        </h2>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Des deals exceptionnels qui disparaissent bientôt. Ne manquez pas ces
          opportunités uniques !
        </p>

        {/* Compte à rebours global */}
        <div className="mt-6 flex justify-center">
          <div className="bg-white rounded-2xl shadow-lg border border-orange-200 px-6 py-4">
            <div className="flex items-center space-x-4">
              <div className="text-orange-600 text-lg">🕒</div>
              <div>
                <div className="text-sm text-gray-500">Prochaine fin dans</div>
                <div className="font-mono font-bold text-orange-600 text-xl">
                  {timeLeft[FLASH_DEALS[0]?.id] || '00:00:00'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carrousel des deals */}
      <div className="relative">
        {/* Contrôles de navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-white/90 hover:bg-white text-gray-800 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
          aria-label="Deals précédents"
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-white/90 hover:bg-white text-gray-800 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
          aria-label="Deals suivants"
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
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Grille des deals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleDeals.map((deal) => {
            const convertedOriginal = convertProductPrice(deal.originalPrice);
            const convertedDiscount = convertProductPrice(deal.discountPrice);
            const progress = (deal.sold / deal.total) * 100;

            return (
              <div
                key={deal.id}
                className="bg-white rounded-3xl shadow-xl border border-orange-100 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
              >
                <div className="p-6">
                  {/* En-tête du deal */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                          -{deal.discountPercentage}%
                        </span>
                        {deal.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {deal.name}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {deal.description}
                      </p>
                    </div>

                    {/* Compte à rebours individuel */}
                    <div className="text-center bg-red-50 rounded-lg px-3 py-2 border border-red-200">
                      <div className="text-xs text-red-600 font-medium mb-1">
                        FIN DANS
                      </div>
                      <div className="font-mono font-bold text-red-600 text-lg">
                        {timeLeft[deal.id] || '00:00:00'}
                      </div>
                    </div>
                  </div>

                  {/* Barre de progression */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>
                        Vendu: {deal.sold}/{deal.total}
                      </span>
                      <span className="text-red-600 font-semibold">
                        {Math.round(progress)}% parti
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-red-500 to-orange-500 h-3 rounded-full transition-all duration-1000"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Prix et actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline space-x-2">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatPrice(convertedDiscount, state.currency)}
                      </div>
                      <div className="text-lg text-gray-500 line-through">
                        {formatPrice(convertedOriginal, state.currency)}
                      </div>
                      <div className="text-sm text-green-600 font-semibold">
                        Économisez{' '}
                        {formatPrice(
                          convertedOriginal - convertedDiscount,
                          state.currency
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105">
                        Acheter Maintenant
                      </button>
                      <button className="border border-gray-300 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                        ♡
                      </button>
                    </div>
                  </div>

                  {/* Catégorie et stock */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500">
                    <span>📦 {deal.category}</span>
                    <span
                      className={`font-semibold ${
                        deal.sold >= deal.total * 0.8
                          ? 'text-red-600'
                          : 'text-green-600'
                      }`}
                    >
                      {deal.sold >= deal.total * 0.8
                        ? '🔄 Bientôt épuisé'
                        : '✅ En stock'}
                    </span>
                  </div>
                </div>

                {/* Bandeau d'urgence */}
                {deal.sold >= deal.total * 0.9 && (
                  <div className="bg-red-600 text-white text-center py-2 px-4 animate-pulse">
                    ⚠️ DERNIÈRES UNITÉS DISPONIBLES - NE MANQUEZ PAS VOTRE
                    CHANCE !
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Indicateurs de slide */}
        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: Math.ceil(FLASH_DEALS.length / 2) }).map(
            (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-orange-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Aller au slide ${index + 1}`}
              />
            )
          )}
        </div>
      </div>

      {/* CTA final */}
      <div className="text-center mt-12">
        <Link
          href="/flash-deals"
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <span>🔥</span>
          <span>VOIR TOUTES LES PROMOTIONS FLASH</span>
          <span>→</span>
        </Link>

        <p className="text-gray-600 mt-4 text-sm">
          Plus de {FLASH_DEALS.length} deals exceptionnels vous attendent
        </p>
      </div>
    </div>
  );
}
