'use client';

import { useEffect } from 'react';
import Header from '@/components/layout/Header';
import HeroCarousel from '@/components/home/HeroCarousel';
import CategoryGrid from '@/components/home/CategoryGrid';
import FlashDeals from '@/components/home/FlashDeals';
import ProductShowcase from '@/components/home/ProductShowcase';
import FeatureCards from '@/components/home/FeatureCards';
import Footer from '@/components/layout/Footer';

export default function Home() {
  // Effet pour l'analytics et le tracking (à implémenter plus tard)
  useEffect(() => {
    // Simulation d'événement de vue page
    console.log("Page d'accueil chargée");

    // Ici on ajoutera Google Analytics ou autre outil de tracking
    // gtag('config', 'GA_MEASUREMENT_ID', { page_title: 'Accueil' });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header avec navigation complète */}
      <Header />

      {/* Contenu principal de la page d'accueil */}
      <main className="flex-1">
        {/* Section Hero avec Carrousel - Premier élément visible */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>
          <HeroCarousel />
        </section>

        {/* Section Catégories Populaires - Navigation rapide */}
        <section className="section-container bg-white relative overflow-hidden">
          {/* Fond décoratif */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full translate-x-1/3 translate-y-1/3 opacity-50"></div>

          <div className="relative z-10">
            {/* En-tête de section avec titre animé */}
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                <span className="text-gradient bg-gradient-to-r from-blue-600 to-purple-600">
                  Catégories Populaires
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Découvrez nos meilleures catégories de produits high-tech
                <span className="block text-sm text-gray-500 mt-2">
                  De la Chine vers l'Afrique avec des prix imbattables
                </span>
              </p>
            </div>

            {/* Grille de catégories interactive */}
            <CategoryGrid />
          </div>
        </section>

        {/* Section Flash Deals - Urgence d'achat */}
        <section className="section-container relative bg-gradient-to-r from-orange-50 via-red-50 to-pink-50">
          {/* Éléments décoratifs */}
          <div className="absolute top-4 right-4 w-8 h-8 bg-red-500 rounded-full animate-ping opacity-20"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 bg-orange-500 rounded-full animate-bounce"></div>

          <div className="relative z-10">
            <FlashDeals />
          </div>
        </section>

        {/* Section Nouveaux Produits - Dernières arrivées */}
        <section className="section-container bg-white">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <span>🆕</span>
              <span>NOUVEAUTÉS EXCLUSIVES</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Dernières <span className="text-gradient">Arrivées</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Les produits les plus récents directement des usines chinoises
            </p>
          </div>

          <ProductShowcase type="new" />
        </section>

        {/* Section Produits Tendances - Les plus populaires */}
        <section className="section-container bg-gray-50">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <span>🔥</span>
              <span>PRODUITS TENDANCES</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Les <span className="text-gradient">Plus Populaires</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ce que nos clients africains préfèrent actuellement
            </p>
          </div>

          <ProductShowcase type="trending" />
        </section>

        {/* Section Pourquoi Nous Choisir - Avantages */}
        <section className="section-container bg-white">
          <FeatureCards />
        </section>

        {/* Section Newsletter - Engagement */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="section-container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Ne manquez pas nos meilleures offres
              </h2>
              <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                Inscrivez-vous à notre newsletter et recevez 10% de réduction
                sur votre première commande + des offres exclusives
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 rounded-lg border border-blue-300 bg-white/10 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                />
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105">
                  S'inscrire
                </button>
              </div>

              <p className="text-blue-200 text-sm mt-4">
                🔒 Nous respectons votre vie privée. Désabonnez-vous à tout
                moment.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer complet */}
      <Footer />
    </div>
  );
}
