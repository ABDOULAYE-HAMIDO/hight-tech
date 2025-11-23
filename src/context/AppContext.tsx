'use client'; // Indique que ce composant s'exécute côté client

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, User, CartItem, Product } from '@/types';
import { calculateCartTotal, convertPrice } from '@/lib/utils';

// Définition du type pour le contexte avec toutes les fonctions disponibles
interface AppContextType {
  state: AppState; // État global de l'application
  setCurrency: (currency: string) => void; // Changer la devise
  setLanguage: (language: string) => void; // Changer la langue
  setUser: (user: User | null) => void; // Définir l'utilisateur connecté
  addToCart: (product: Product, quantity?: number) => void; // Ajouter au panier
  removeFromCart: (productId: string) => void; // Retirer du panier
  updateCartQuantity: (productId: string, quantity: number) => void; // Modifier quantité
  toggleMenu: () => void; // Basculer le menu mobile
  clearCart: () => void; // Vider le panier
  getCartTotal: () => number; // Calculer le total du panier
  convertProductPrice: (price: number) => number; // Convertir le prix d'un produit
}

// Création du contexte avec une valeur par défaut undefined
const AppContext = createContext<AppContextType | undefined>(undefined);

// État initial de l'application selon le cahier des charges
const initialState: AppState = {
  currency: 'XOF', // Devise par défaut: Franc CFA Ouest
  language: 'fr', // Langue par défaut: Français
  user: null, // Utilisateur non connecté par défaut
  cart: [], // Panier vide initialement
  isMenuOpen: false, // Menu mobile fermé par défaut
};

// Reducer pour gérer les actions sur l'état global
function appReducer(state: AppState, action: any): AppState {
  switch (action.type) {
    // Action pour changer la devise
    case 'SET_CURRENCY':
      return {
        ...state,
        currency: action.payload, // Met à jour la devise
      };

    // Action pour changer la langue
    case 'SET_LANGUAGE':
      return {
        ...state,
        language: action.payload, // Met à jour la langue
      };

    // Action pour définir l'utilisateur connecté
    case 'SET_USER':
      return {
        ...state,
        user: action.payload, // Met à jour l'utilisateur
      };

    // Action pour définir le panier complet
    case 'SET_CART':
      return {
        ...state,
        cart: action.payload, // Remplace tout le panier
      };

    // Action pour ajouter un produit au panier
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(
        (item) => item.product.id === action.payload.product.id
      );

      // Si le produit existe déjà, on augmente la quantité
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.product.id === action.payload.product.id
              ? {
                  ...item,
                  quantity: item.quantity + (action.payload.quantity || 1),
                }
              : item
          ),
        };
      }

      // Sinon, on ajoute le nouveau produit
      return {
        ...state,
        cart: [
          ...state.cart,
          {
            ...action.payload,
            quantity: action.payload.quantity || 1,
          },
        ],
      };

    // Action pour retirer un produit du panier
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.product.id !== action.payload),
      };

    // Action pour modifier la quantité d'un produit
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    // Action pour vider complètement le panier
    case 'CLEAR_CART':
      return {
        ...state,
        cart: [], // Panier vide
      };

    // Action pour basculer l'état du menu mobile
    case 'TOGGLE_MENU':
      return {
        ...state,
        isMenuOpen: !state.isMenuOpen, // Inverse l'état actuel
      };

    // Action pour définir explicitement l'état du menu
    case 'SET_MENU_OPEN':
      return {
        ...state,
        isMenuOpen: action.payload, // Définit l'état du menu
      };

    // Par défaut, retourne l'état inchangé
    default:
      return state;
  }
}

// Provider du contexte qui englobe toute l'application
export function AppProvider({ children }: { children: React.ReactNode }) {
  // useReducer pour gérer l'état complexe avec des actions
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Effet pour charger l'état depuis le localStorage au démarrage
  useEffect(() => {
    const savedState = localStorage.getItem('ht-global-state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);

        // Restaure la devise si elle est valide
        if (parsedState.currency) {
          dispatch({ type: 'SET_CURRENCY', payload: parsedState.currency });
        }

        // Restaure la langue si elle est valide
        if (parsedState.language) {
          dispatch({ type: 'SET_LANGUAGE', payload: parsedState.language });
        }

        // Restaure le panier si il existe
        if (parsedState.cart && Array.isArray(parsedState.cart)) {
          dispatch({ type: 'SET_CART', payload: parsedState.cart });
        }

        // Restaure l'état du menu
        if (typeof parsedState.isMenuOpen === 'boolean') {
          dispatch({ type: 'SET_MENU_OPEN', payload: parsedState.isMenuOpen });
        }
      } catch (error) {
        console.error("Erreur lors du chargement de l'état:", error);
      }
    }
  }, []); // [] signifie que cet effet ne s'exécute qu'au montage

  // Effet pour sauvegarder l'état dans le localStorage à chaque changement
  useEffect(() => {
    const stateToSave = {
      currency: state.currency,
      language: state.language,
      cart: state.cart,
      isMenuOpen: state.isMenuOpen,
    };

    try {
      localStorage.setItem('ht-global-state', JSON.stringify(stateToSave));
    } catch (error) {
      console.error("Erreur lors de la sauvegarde de l'état:", error);
    }
  }, [state.currency, state.language, state.cart, state.isMenuOpen]); // Déclenché quand ces valeurs changent

  // Fonction pour changer la devise
  const setCurrency = (currency: string) =>
    dispatch({ type: 'SET_CURRENCY', payload: currency });

  // Fonction pour changer la langue
  const setLanguage = (language: string) =>
    dispatch({ type: 'SET_LANGUAGE', payload: language });

  // Fonction pour définir l'utilisateur connecté
  const setUser = (user: User | null) =>
    dispatch({ type: 'SET_USER', payload: user });

  // Fonction pour ajouter un produit au panier
  const addToCart = (product: Product, quantity: number = 1) =>
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } });

  // Fonction pour retirer un produit du panier
  const removeFromCart = (productId: string) =>
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });

  // Fonction pour modifier la quantité d'un produit
  const updateCartQuantity = (productId: string, quantity: number) =>
    dispatch({
      type: 'UPDATE_CART_QUANTITY',
      payload: { productId, quantity },
    });

  // Fonction pour vider le panier
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  // Fonction pour basculer le menu mobile
  const toggleMenu = () => dispatch({ type: 'TOGGLE_MENU' });

  // Fonction pour calculer le total du panier
  const getCartTotal = (): number => {
    return calculateCartTotal(state.cart, state.currency);
  };

  // Fonction pour convertir le prix d'un produit dans la devise actuelle
  const convertProductPrice = (price: number): number => {
    return convertPrice(price, 'CNY', state.currency);
  };

  // Valeur du contexte avec toutes les fonctions et l'état
  const value: AppContextType = {
    state,
    setCurrency,
    setLanguage,
    setUser,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleMenu,
    clearCart,
    getCartTotal,
    convertProductPrice,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Hook personnalisé pour utiliser le contexte
export function useApp() {
  const context = useContext(AppContext);

  // Vérifie que le hook est utilisé dans un composant enfant de AppProvider
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }

  return context;
}
