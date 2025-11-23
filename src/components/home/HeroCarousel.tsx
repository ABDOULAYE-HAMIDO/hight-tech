'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

// Données des slides du carrousel
const CAROUSEL_SLIDES = [
  {
    id: 1,
    title: 'Nouveaux Smartphones 2024',
    subtitle: 'Dernières technologies à prix direct usine',
    description: 'iPhone 15 Pro Max, Samsung Galaxy S24, Xiaomi 14 et plus',
    image: '/images/heroes/smartphones-hero.jpg',
    buttonText: 'Découvrir',
    buttonLink: '/categories/electronique/telephones-tablettes',
    badge: 'Nouveau',
    badgeColor: 'bg-green-500',
    theme: 'blue',
  },
  {
    id: 2,
    title: 'Promotions Flash',
    subtitle: "Jusqu'à -70% sur l'électronique",
    description:
      'Offres limitées dans le temps, ne manquez pas ces deals exceptionnels',
    image: '/images/heroes/flash-sales-hero.jpg',
    buttonText: 'Voir les offres',
    buttonLink: '/flash-deals',
    badge: 'Promo',
    badgeColor: 'bg-red-500',
    theme: 'red',
  },
  {
    id: 3,
    title: 'Livraison Express Afrique',
    subtitle: 'De Chine vers votre pays en 7-15 jours',
    description: 'Service de livraison garanti avec suivi en temps réel',
    image: '/images/heroes/shipping-hero.jpg',
    buttonText: 'En savoir plus',
    buttonLink: '/shipping',
    badge: 'Express',
    badgeColor: 'bg-purple-500',
    theme: 'purple',
  },
  {
    id: 4,
    title: 'Électroménager Premium',
    subtitle: 'Marques internationales à prix chinois',
    description: 'Réfrigérateurs, climatiseurs, TV et appareils de qualité',
    image: '/images/heroes/appliances-hero.jpg',
    buttonText: 'Explorer',
    buttonLink: '/categories/electromenager',
    badge: 'Qualité',
    badgeColor: 'bg-blue-500',
    theme: 'indigo',
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { state } = useApp();

  // Fonction pour passer au slide suivant
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  }, []);

  // Fonction pour passer au slide précédent
  const prevSlide = useCallback(() => {
    setCurrentSlide(
      (prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length
    );
  }, []);

  // Fonction pour aller à un slide spécifique
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Redémarre l'auto-play après un certain temps
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Auto-play du carrousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextSlide, 5000); // Change toutes les 5 secondes
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  // Arrêter l'auto-play au survol
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const currentSlideData = CAROUSEL_SLIDES[currentSlide];

  return (
    <section
      className="relative h-[600px] lg:h-[700px] overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Slides du carrousel */}
      <div className="relative w-full h-full">
        {CAROUSEL_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Image de fond avec overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10"></div>

            {/* Image de fond simulée (remplacée par vraie image plus tard) */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${
                slide.theme === 'blue'
                  ? 'from-blue-500 to-blue-700'
                  : slide.theme === 'red'
                  ? 'from-red-500 to-orange-600'
                  : slide.theme === 'purple'
                  ? 'from-purple-600 to-pink-600'
                  : 'from-indigo-600 to-blue-800'
              }`}
            ></div>

            {/* Contenu du slide */}
            <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
              <div className="max-w-2xl text-white animate-fade-in">
                {/* Badge */}
                {slide.badge && (
                  <span
                    className={`${slide.badgeColor} text-white px-4 py-2 rounded-full text-sm font-semibold inline-flex items-center space-x-2 mb-6`}
                  >
                    <span>✨</span>
                    <span>{slide.badge}</span>
                  </span>
                )}

                {/* Titre principal */}
                <h1 className="text-4xl lg:text-6xl font-bold mb-4 leading-tight">
                  {slide.title}
                </h1>

                {/* Sous-titre */}
                <h2 className="text-xl lg:text-2xl text-blue-100 mb-4 font-medium">
                  {slide.subtitle}
                </h2>

                {/* Description */}
                <p className="text-lg text-gray-200 mb-8 max-w-lg">
                  {slide.description}
                </p>

                {/* Bouton d'action */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={slide.buttonLink}
                    className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
                  >
                    <span>{slide.buttonText}</span>
                    <span>→</span>
                  </Link>

                  <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105">
                    En savoir plus
                  </button>
                </div>

                {/* Indicateurs supplémentaires */}
                <div className="flex items-center space-x-4 mt-8 text-sm text-blue-100">
                  <div className="flex items-center space-x-2">
                    <span>🚚</span>
                    <span>Livraison gratuite</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>🛡️</span>
                    <span>Garantie 1 an</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>🌍</span>
                    <span>Livraison Afrique</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contrôles de navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
        aria-label="Slide précédent"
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
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
        aria-label="Slide suivant"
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

      {/* Indicateurs de slide */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
        {CAROUSEL_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Aller au slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Compteur de slides */}
      <div className="absolute top-8 right-8 z-30 bg-black/30 text-white px-3 py-2 rounded-full text-sm backdrop-blur-sm">
        <span className="font-mono">
          {String(currentSlide + 1).padStart(2, '0')} /{' '}
          {String(CAROUSEL_SLIDES.length).padStart(2, '0')}
        </span>
      </div>

      {/* CTA flottant */}
      <div className="absolute bottom-8 right-8 z-30">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full shadow-lg animate-bounce-gentle">
          <div className="flex items-center space-x-2">
            <span>🔥</span>
            <span className="font-semibold">Promotions en cours</span>
          </div>
        </div>
      </div>
    </section>
  );
}
