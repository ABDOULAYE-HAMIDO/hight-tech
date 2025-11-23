'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { formatPrice, convertPrice } from '@/lib/utils';

// Interface pour les produits
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  isNew?: boolean;
  isTrending?: boolean;
}

// Données des produits (simulées)
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro 128GB',
    description: 'Titanium, Dynamic Island, Camera Pro',
    price: 8500,
    originalPrice: 9500,
    images: ['/images/products/iphone15-pro.jpg'],
    category: 'Téléphones',
    brand: 'Apple',
    rating: 4.8,
    reviewCount: 1247,
    stock: 45,
    tags: ['Nouveau', '5G', 'Pro'],
    isNew: true,
    isTrending: true,
  },
  {
    id: '2',
    name: 'Samsung Galaxy Z Flip5',
    description: 'Écran pliable, design compact',
    price: 7200,
    originalPrice: 8000,
    images: ['/images/products/galaxy-z-flip5.jpg'],
    category: 'Téléphones',
    brand: 'Samsung',
    rating: 4.6,
    reviewCount: 892,
    stock: 32,
    tags: ['Pliable', 'Compact', '5G'],
    isTrending: true,
  },
  {
    id: '3',
    name: 'MacBook Pro 14" M3',
    description: 'Chip M3 Pro, 18GB RAM, 512GB SSD',
    price: 14500,
    images: ['/images/products/macbook-pro-14.jpg'],
    category: 'Ordinateurs',
    brand: 'Apple',
    rating: 4.9,
    reviewCount: 567,
    stock: 18,
    tags: ['M3', 'Pro', 'Performance'],
    isNew: true,
  },
  {
    id: '4',
    name: 'Sony WH-1000XM5',
    description: 'Casque noise cancelling premium',
    price: 1800,
    originalPrice: 2200,
    images: ['/images/products/sony-wh1000xm5.jpg'],
    category: 'Audio',
    brand: 'Sony',
    rating: 4.7,
    reviewCount: 2341,
    stock: 67,
    tags: ['Noise Cancelling', 'Wireless', 'Premium'],
    isTrending: true,
  },
  {
    id: '5',
    name: 'iPad Air 5ème Génération',
    description: 'Chip M1, écran Liquid Retina',
    price: 6800,
    images: ['/images/products/ipad-air-5.jpg'],
    category: 'Tablettes',
    brand: 'Apple',
    rating: 4.5,
    reviewCount: 789,
    stock: 25,
    tags: ['M1', 'Liquid Retina', 'Stylus'],
    isNew: true,
  },
  {
    id: '6',
    name: 'Dyson V15 Detect',
    description: 'Aspirateur balai avec laser',
    price: 3200,
    originalPrice: 3800,
    images: ['/images/products/dyson-v15.jpg'],
    category: 'Électroménager',
    brand: 'Dyson',
    rating: 4.8,
    reviewCount: 1567,
    stock: 42,
    tags: ['Laser', 'Cordless', 'Premium'],
    isTrending: true,
  },
  {
    id: '7',
    name: 'Nintendo Switch OLED',
    description: 'Console gaming avec écran OLED',
    price: 2900,
    images: ['/images/products/switch-oled.jpg'],
    category: 'Gaming',
    brand: 'Nintendo',
    rating: 4.6,
    reviewCount: 3456,
    stock: 89,
    tags: ['Gaming', 'OLED', 'Portable'],
    isTrending: true,
  },
  {
    id: '8',
    name: 'Samsung Galaxy Watch6',
    description: 'Montre connectée, santé avancée',
    price: 1200,
    originalPrice: 1500,
    images: ['/images/products/galaxy-watch6.jpg'],
    category: 'Montres Connectées',
    brand: 'Samsung',
    rating: 4.4,
    reviewCount: 1234,
    stock: 56,
    tags: ['Smartwatch', 'Santé', 'Android'],
    isNew: true,
  },
];

interface ProductShowcaseProps {
  type: 'new' | 'trending';
}

export default function ProductShowcase({ type }: ProductShowcaseProps) {
  const { state, addToCart, convertProductPrice } = useApp();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Filtrer les produits selon le type
  const filteredProducts = PRODUCTS.filter((product) =>
    type === 'new' ? product.isNew : product.isTrending
  ).slice(0, 8);

  const title = type === 'new' ? 'Nouveaux Produits' : 'Produits Tendances';
  const description =
    type === 'new'
      ? 'Découvrez les dernières arrivées directement des usines'
      : 'Les produits les plus populaires chez nos clients';

  // Gestion des favoris
  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  // Ajouter au panier
  const handleAddToCart = (product: Product) => {
    addToCart(product);

    // Animation de confirmation
    const button = document.getElementById(`add-to-cart-${product.id}`);
    if (button) {
      button.classList.add('animate-bounce');
      setTimeout(() => button.classList.remove('animate-bounce'), 600);
    }
  };

  return (
    <div className="relative">
      {/* En-tête de section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {title}
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">{description}</p>
      </div>

      {/* Grille des produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {filteredProducts.map((product, index) => {
          const convertedPrice = convertProductPrice(product.price);
          const convertedOriginal = product.originalPrice
            ? convertProductPrice(product.originalPrice)
            : null;
          const isFavorite = favorites.has(product.id);

          return (
            <div
              key={product.id}
              className="card-product group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image du produit */}
              <div className="relative overflow-hidden bg-gray-100 h-48">
                {/* Badges */}
                <div className="absolute top-3 left-3 z-10 flex flex-col space-y-2">
                  {product.isNew && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                      NOUVEAU
                    </span>
                  )}
                  {product.isTrending && (
                    <span className="bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold">
                      TENDANCE
                    </span>
                  )}
                  {convertedOriginal && (
                    <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                      -
                      {Math.round(
                        (1 - convertedPrice / convertedOriginal) * 100
                      )}
                      %
                    </span>
                  )}
                </div>

                {/* Bouton favori */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isFavorite
                      ? 'bg-red-500 text-white'
                      : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'
                  }`}
                  aria-label={
                    isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'
                  }
                >
                  {isFavorite ? '❤️' : '♡'}
                </button>

                {/* Image de fond (simulée) */}
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-4xl">
                  📱
                </div>

                {/* Overlay d'actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 space-y-2">
                    <button
                      id={`add-to-cart-${product.id}`}
                      onClick={() => handleAddToCart(product)}
                      className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors"
                    >
                      🛒 Ajouter au panier
                    </button>
                    <Link
                      href={`/products/${product.id}`}
                      className="block bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors text-center"
                    >
                      👀 Voir détails
                    </Link>
                  </div>
                </div>
              </div>

              {/* Contenu du produit */}
              <div className="p-4">
                {/* Marque et catégorie */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 uppercase font-semibold">
                    {product.brand}
                  </span>
                  <span className="text-xs text-gray-500">
                    {product.category}
                  </span>
                </div>

                {/* Nom du produit */}
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Évaluation */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">
                    ({product.reviewCount})
                  </span>
                </div>

                {/* Prix et stock */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-lg font-bold text-gray-900">
                      {formatPrice(convertedPrice, state.currency)}
                    </span>
                    {convertedOriginal && (
                      <span className="text-sm text-gray-500 line-through">
                        {formatPrice(convertedOriginal, state.currency)}
                      </span>
                    )}
                  </div>

                  <div
                    className={`text-xs px-2 py-1 rounded ${
                      product.stock > 10
                        ? 'bg-green-100 text-green-800'
                        : product.stock > 0
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {product.stock > 10
                      ? 'En stock'
                      : product.stock > 0
                      ? `Il en reste ${product.stock}`
                      : 'Rupture'}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {product.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA final */}
      <div className="text-center mt-12">
        <Link
          href={type === 'new' ? '/new-arrivals' : '/trending'}
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <span>{type === 'new' ? '🆕' : '🔥'}</span>
          <span>
            VOIR TOUS LES{' '}
            {type === 'new' ? 'NOUVEAUX PRODUITS' : 'PRODUITS TENDANCES'}
          </span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}
