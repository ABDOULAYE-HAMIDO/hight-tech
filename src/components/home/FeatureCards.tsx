'use client';

import { useState } from 'react';
import Link from 'next/link';

// Interface pour les fonctionnalités
interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  details: string[];
  color: string;
  gradient: string;
  link: string;
  stats?: string;
}

// Données des fonctionnalités
const FEATURES: Feature[] = [
  {
    id: '1',
    icon: '🚀',
    title: 'Livraison Express',
    description: "De Chine vers l'Afrique en 7-15 jours seulement",
    details: [
      'Suivi en temps réel de votre commande',
      'Dédouanement inclus',
      'Livraison porte-à-porte',
      'Assurance colis incluse',
    ],
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
    link: '/shipping',
    stats: '50K+ colis livrés',
  },
  {
    id: '2',
    icon: '💰',
    title: 'Prix Direct Usine',
    description: "Économisez jusqu'à 60% sans intermédiaires",
    details: [
      'Prix en direct des usines chinoises',
      'Pas de frais cachés',
      'Comparaison de prix automatique',
      'Garantie meilleur prix',
    ],
    color: 'green',
    gradient: 'from-green-500 to-emerald-500',
    link: '/pricing',
    stats: "60% d'économies en moyenne",
  },
  {
    id: '3',
    icon: '🛡️',
    title: 'Paiements Sécurisés',
    description: 'Transactions 100% sécurisées et cryptées',
    details: [
      'Paiement à la livraison disponible',
      'Mobile Money accepté',
      'Cartes bancaires internationales',
      'Protection acheteur incluse',
    ],
    color: 'purple',
    gradient: 'from-purple-500 to-pink-500',
    link: '/payments',
    stats: '100% sécurisé',
  },
  {
    id: '4',
    icon: '🌍',
    title: 'Support Multilingue',
    description: 'Service client en français et anglais 24h/24',
    details: [
      'Support téléphonique et chat',
      'Assistance avant-vente',
      'Suivi post-vente',
      'Résolution sous 24h',
    ],
    color: 'orange',
    gradient: 'from-orange-500 to-red-500',
    link: '/support',
    stats: 'Support 24/7',
  },
  {
    id: '5',
    icon: '🔧',
    title: 'Garantie Étendue',
    description: 'Garantie fabricant + protection HT-Global',
    details: [
      "Garantie jusqu'à 2 ans",
      'Service après-vente local',
      'Pièces de rechange disponibles',
      'Réparation ou remplacement',
    ],
    color: 'indigo',
    gradient: 'from-indigo-500 to-blue-500',
    link: '/warranty',
    stats: '2 ans de garantie',
  },
  {
    id: '6',
    icon: '⭐',
    title: 'Qualité Vérifiée',
    description: 'Tous nos produits sont testés et certifiés',
    details: [
      'Contrôle qualité en usine',
      'Certifications internationales',
      'Test de performance',
      'Satisfaction garantie',
    ],
    color: 'yellow',
    gradient: 'from-yellow-500 to-amber-500',
    link: '/quality',
    stats: '99% de satisfaction',
  },
];

export default function FeatureCards() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  return (
    <div className="relative">
      {/* En-tête de section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full text-lg font-bold mb-4">
          <span>✨</span>
          <span>POURQUOI NOUS CHOISIR ?</span>
          <span>✨</span>
        </div>

        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          L'Excellence <span className="text-gradient">HT-Global</span>
        </h2>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Découvrez pourquoi des milliers de clients africains nous font
          confiance pour leurs achats de produits high-tech depuis la Chine
        </p>
      </div>

      {/* Grille des fonctionnalités */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.map((feature, index) => {
          const isActive = activeFeature === feature.id;

          return (
            <div
              key={feature.id}
              className={`relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-500 transform hover:scale-105 ${
                isActive ? 'ring-4 ring-blue-500 ring-opacity-50' : ''
              }`}
              onMouseEnter={() => setActiveFeature(feature.id)}
              onMouseLeave={() => setActiveFeature(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Fond avec dégradé */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5`}
              ></div>

              {/* Élément décoratif */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} rounded-full -translate-y-16 translate-x-16 opacity-10`}
              ></div>

              {/* Contenu */}
              <div className="relative z-10 p-6">
                {/* En-tête */}
                <div className="flex items-start space-x-4 mb-4">
                  {/* Icône */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-2xl text-white shadow-lg`}
                  >
                    {feature.icon}
                  </div>

                  {/* Titre et description */}
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-xl mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Détails (apparaissent au hover) */}
                <div
                  className={`space-y-3 transition-all duration-300 ${
                    isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <div className="border-t border-gray-100 pt-4">
                    <h4 className="font-semibold text-gray-900 text-sm mb-3">
                      Avantages inclus :
                    </h4>
                    <ul className="space-y-2">
                      {feature.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-center space-x-3 text-sm text-gray-600"
                        >
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${feature.gradient} rounded-full`}
                          ></div>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pied de carte */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                  {/* Statistique */}
                  {feature.stats && (
                    <div className="text-sm font-semibold text-gray-700">
                      {feature.stats}
                    </div>
                  )}

                  {/* Lien d'action */}
                  <Link
                    href={feature.link}
                    className={`flex items-center space-x-2 text-sm font-semibold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent hover:scale-105 transition-transform duration-200`}
                  >
                    <span>En savoir plus</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>

              {/* Indicateur de hover */}
              <div
                className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="flex items-center space-x-1 text-blue-600 text-xs font-medium">
                  <span>ℹ️</span>
                  <span>Maintenez pour les détails</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Section de confiance */}
      <div className="mt-16 bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 border border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Texte */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Votre Confiance, Notre Engagement
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              Rejoignez la communauté de plus de{' '}
              <strong>100,000 clients satisfaits</strong>à travers l'Afrique qui
              nous font confiance pour leurs achats high-tech.
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                { label: 'Clients satisfaits', value: '100K+' },
                { label: 'Produits livrés', value: '500K+' },
                { label: 'Taux de satisfaction', value: '99%' },
                { label: 'Pays desservis', value: '15+' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Témoignages */}
          <div className="space-y-4">
            {[
              {
                name: 'Marie D.',
                location: 'Dakar, Sénégal',
                comment:
                  'Commande reçue en 8 jours seulement ! Produit parfait et prix imbattable.',
                rating: 5,
              },
              {
                name: 'Jean K.',
                location: "Abidjan, Côte d'Ivoire",
                comment:
                  "Service client exceptionnel. Ils m'ont aidé à choisir le bon produit.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200"
              >
                <div className="flex items-center space-x-2 mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  "{testimonial.comment}"
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="font-semibold">{testimonial.name}</span>
                  <span>{testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA final */}
      <div className="text-center mt-12">
        <div className="inline-flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 bg-white rounded-3xl shadow-2xl border border-gray-200 p-8">
          <div className="text-left">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Prêt à Faire vos Premiers Achats ?
            </h3>
            <p className="text-gray-600">
              Rejoignez des milliers de clients satisfaits et bénéficiez de 10%
              de réduction sur votre première commande
            </p>
          </div>

          <div className="flex space-x-4">
            <Link
              href="/register"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
            >
              Créer un Compte
            </Link>
            <Link
              href="/categories"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              Parcourir
            </Link>
          </div>
        </div>

        <p className="text-gray-500 mt-4 text-sm">
          🎁 Offre de bienvenue : 10% de réduction immédiate + livraison
          gratuite
        </p>
      </div>
    </div>
  );
}
