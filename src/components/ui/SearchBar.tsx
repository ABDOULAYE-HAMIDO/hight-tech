'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SearchBarProps {
  onFocusChange?: (isFocused: boolean) => void;
  onSearch?: () => void;
}

// Données de recherche simulées (seront remplacées par l'API)
const POPULAR_SEARCHES = [
  'iPhone 15 Pro Max',
  'Samsung Galaxy S24 Ultra',
  'Laptop Gaming RTX 4060',
  'AirPods Pro 2',
  'Smart TV 4K 55 pouces',
  'PlayStation 5 Slim',
  'Xiaomi Redmi Note 13',
  'Montre Connectée Apple Watch',
  'Tablette Samsung Galaxy Tab',
  'Enceinte Bluetooth JBL',
];

const SEARCH_SUGGESTIONS = {
  iphone: [
    'iPhone 15 Pro Max',
    'iPhone 15',
    'iPhone 14 Pro',
    'Accessoires iPhone',
  ],
  samsung: [
    'Samsung Galaxy S24',
    'Samsung Galaxy Tab',
    'Samsung Watch',
    'Télévisions Samsung',
  ],
  laptop: ['Laptop Gaming', 'Laptop Bureau', 'MacBook Air', 'Laptop ASUS'],
  gaming: [
    'PlayStation 5',
    'Xbox Series X',
    'Manettes Gaming',
    'Casques Gaming',
  ],
};

const CATEGORY_SUGGESTIONS = [
  { name: '📱 Téléphones', slug: 'telephones', count: 1250 },
  { name: '💻 Ordinateurs', slug: 'ordinateurs', count: 856 },
  { name: '🎧 Audio', slug: 'audio', count: 432 },
  { name: '📺 TV & Vidéo', slug: 'tv-video', count: 298 },
  { name: '⌚ Montres Connectées', slug: 'montres-connectees', count: 167 },
  { name: '🎮 Gaming', slug: 'gaming', count: 543 },
];

export default function SearchBar({ onFocusChange, onSearch }: SearchBarProps) {
  const { state } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [categorySuggestions, setCategorySuggestions] = useState<
    typeof CATEGORY_SUGGESTIONS
  >([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Charger les recherches récentes depuis le localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ht-global-recent-searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved).slice(0, 5));
      } catch (error) {
        console.error('Erreur chargement recherches récentes:', error);
      }
    }
  }, []);

  // Sauvegarder une recherche récente
  const saveRecentSearch = useCallback(
    (search: string) => {
      if (!search.trim()) return;

      const updated = [
        search,
        ...recentSearches.filter((s) => s !== search),
      ].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem(
        'ht-global-recent-searches',
        JSON.stringify(updated)
      );
    },
    [recentSearches]
  );

  // Générer les suggestions en temps réel
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setCategorySuggestions([]);
      return;
    }

    setIsLoading(true);

    // Simulation de délai API
    const timer = setTimeout(() => {
      const lowerQuery = query.toLowerCase();

      // Suggestions basées sur le texte
      const textSuggestions = POPULAR_SEARCHES.filter((item) =>
        item.toLowerCase().includes(lowerQuery)
      ).slice(0, 5);

      // Suggestions basées sur les catégories
      const categoryMatches = CATEGORY_SUGGESTIONS.filter((cat) =>
        cat.name.toLowerCase().includes(lowerQuery)
      ).slice(0, 3);

      // Suggestions contextuelles
      const contextualSuggestions = Object.entries(SEARCH_SUGGESTIONS)
        .filter(([key]) => lowerQuery.includes(key))
        .flatMap(([, values]) => values)
        .slice(0, 3);

      setSuggestions([...textSuggestions, ...contextualSuggestions]);
      setCategorySuggestions(categoryMatches);
      setIsLoading(false);
    }, 150);

    return () => clearTimeout(timer);
  }, [query]);

  // Fermer la dropdown au clic externe
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        onFocusChange?.(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onFocusChange]);

  // Gérer le focus
  const handleFocus = () => {
    setIsOpen(true);
    onFocusChange?.(true);
  };

  // Effectuer une recherche
  const performSearch = (searchQuery: string = query) => {
    if (!searchQuery.trim()) return;

    saveRecentSearch(searchQuery);
    setIsOpen(false);
    onFocusChange?.(false);
    onSearch?.();

    // Navigation vers la page de résultats
    router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  // Gérer la soumission du formulaire
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  // Sélectionner une suggestion
  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    performSearch(suggestion);
  };

  // Effacer une recherche récente
  const clearRecentSearch = (searchToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = recentSearches.filter((s) => s !== searchToRemove);
    setRecentSearches(updated);
    localStorage.setItem('ht-global-recent-searches', JSON.stringify(updated));
  };

  // Effacer toutes les recherches récentes
  const clearAllRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('ht-global-recent-searches');
  };

  return (
    <div className="relative w-full" ref={searchRef}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          {/* Champ de recherche */}
          <input
            ref={inputRef}
            type="text"
            placeholder="Rechercher des produits, marques, catégories..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={handleFocus}
            className="w-full px-4 py-3 pl-12 pr-24 border border-gray-300 rounded-full 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     transition-all duration-200 shadow-sm bg-white
                     placeholder-gray-500 text-gray-900 text-sm"
            aria-label="Rechercher des produits"
            aria-expanded={isOpen}
            aria-controls="search-results"
          />

          {/* Icône de recherche */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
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
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Indicateur de chargement */}
          {isLoading && (
            <div className="absolute right-20 top-1/2 transform -translate-y-1/2">
              <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Bouton de recherche */}
          <button
            type="submit"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 
                     bg-gradient-to-r from-blue-600 to-purple-600 
                     text-white px-6 py-2 rounded-full 
                     hover:from-blue-700 hover:to-purple-700 
                     transition-all duration-300 font-medium text-sm
                     focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                     disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!query.trim() || isLoading}
          >
            Rechercher
          </button>
        </div>
      </form>

      {/* Dropdown des résultats de recherche */}
      {isOpen && (
        <div
          id="search-results"
          className="absolute top-full left-0 right-0 bg-white border border-gray-200 
                   rounded-2xl shadow-2xl mt-2 z-50 max-h-96 overflow-y-auto 
                   animate-fade-in scrollbar-thin"
        >
          {/* Recherches récentes */}
          {recentSearches.length > 0 && (
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 text-sm">
                  Recherches récentes
                </h3>
                <button
                  onClick={clearAllRecentSearches}
                  className="text-blue-600 hover:text-blue-700 text-xs font-medium"
                >
                  Tout effacer
                </button>
              </div>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(search)}
                    className="w-full text-left p-2 hover:bg-blue-50 rounded-lg 
                             transition-colors duration-200 flex items-center justify-between 
                             group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-gray-400 text-sm">🕒</span>
                      <span className="text-gray-700 text-sm">{search}</span>
                    </div>
                    <button
                      onClick={(e) => clearRecentSearch(search, e)}
                      className="opacity-0 group-hover:opacity-100 text-gray-400 
                               hover:text-gray-600 transition-opacity duration-200"
                    >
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
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Recherches populaires */}
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">
              Recherches populaires
            </h3>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((search) => (
                <button
                  key={search}
                  onClick={() => handleSuggestionClick(search)}
                  className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-full 
                           text-sm transition-colors duration-200 flex items-center 
                           group"
                >
                  <span className="text-blue-600 mr-2 group-hover:scale-110 transition-transform">
                    🔍
                  </span>
                  <span className="text-gray-700">{search}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Suggestions en temps réel */}
          {query && suggestions.length > 0 && (
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 text-sm mb-3">
                Suggestions pour "{query}"
              </h3>
              <div className="space-y-2">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left p-3 hover:bg-blue-50 rounded-lg 
                             transition-colors duration-200 flex items-center 
                             group/suggestion"
                  >
                    <span className="text-blue-600 mr-3 text-lg">💡</span>
                    <span className="text-gray-700 group-hover/suggestion:text-blue-600">
                      {suggestion}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions de catégories */}
          {query && categorySuggestions.length > 0 && (
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 text-sm mb-3">
                Catégories correspondantes
              </h3>
              <div className="space-y-2">
                {categorySuggestions.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/categories/${category.slug}`}
                    className="flex items-center justify-between p-3 hover:bg-blue-50 
                             rounded-lg transition-colors duration-200 group/category"
                    onClick={() => {
                      setIsOpen(false);
                      onFocusChange?.(false);
                      onSearch?.();
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-gray-400 text-lg">
                        {category.name.split(' ')[0]}
                      </span>
                      <span className="text-gray-700 group-hover/category:text-blue-600">
                        {category.name.split(' ').slice(1).join(' ')}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                      {category.count} produits
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Aucun résultat */}
          {query &&
            suggestions.length === 0 &&
            categorySuggestions.length === 0 &&
            !isLoading && (
              <div className="p-8 text-center">
                <div className="text-gray-400 text-4xl mb-3">🔍</div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Aucun résultat trouvé
                </h3>
                <p className="text-gray-600 text-sm">
                  Essayez d'autres termes ou parcourez nos catégories
                </p>
              </div>
            )}

          {/* Catégories populaires */}
          <div className="p-4 bg-gray-50 rounded-b-2xl">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">
              Parcourir par catégorie
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {CATEGORY_SUGGESTIONS.slice(0, 6).map((category) => (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}`}
                  className="text-gray-600 hover:text-blue-600 transition-colors 
                           duration-200 text-left py-2 px-3 hover:bg-white rounded-lg 
                           flex items-center space-x-2"
                  onClick={() => {
                    setIsOpen(false);
                    onFocusChange?.(false);
                    onSearch?.();
                  }}
                >
                  <span>{category.name.split(' ')[0]}</span>
                  <span className="flex-1 truncate">
                    {category.name.split(' ').slice(1).join(' ')}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
