// Utilitaires généraux de l'application
// Fonctions réutilisables dans toute l'app

import { type ClassValue, clsx } from 'clsx'; // Pour fusionner les classes CSS
import { twMerge } from 'tailwind-merge'; // Pour merger les classes Tailwind
import { SUPPORTED_CURRENCIES, DEFAULT_EXCHANGE_RATES } from './constants';

/**
 * Fusionne les classes CSS avec support de Tailwind
 * @param inputs - Classes CSS à fusionner
 * @returns Chaîne de classes fusionnées
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs)); // Fusionne d'abord avec clsx, puis avec tailwind-merge
}

/**
 * Formate un prix selon la devise et la locale
 * @param price - Prix à formater
 * @param currency - Code devise (XOF, EUR, etc.)
 * @returns Prix formaté avec symbole devise
 */
export function formatPrice(price: number, currency: string): string {
  // Trouve la configuration de la devise
  const currencyConfig = SUPPORTED_CURRENCIES.find((c) => c.code === currency);

  // Utilise la locale de la devise ou fr-FR par défaut
  const locale = currencyConfig?.locale || 'fr-FR';

  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0, // Pas de décimales pour XOF, XAF
    maximumFractionDigits: 2, // Maximum 2 décimales
  });

  return formatter.format(price);
}

/**
 * Convertit un prix d'une devise à une autre
 * @param price - Prix à convertir
 * @param fromCurrency - Devise source
 * @param toCurrency - Devise cible
 * @param rates - Taux de change (optionnel)
 * @returns Prix converti
 */
export function convertPrice(
  price: number,
  fromCurrency: string,
  toCurrency: string,
  rates: Record<string, number> = DEFAULT_EXCHANGE_RATES
): number {
  // Si même devise, retourne le prix original
  if (fromCurrency === toCurrency) return price;

  // Convertit via USD comme devise intermédiaire
  const rateFrom = rates[fromCurrency] || 1;
  const rateTo = rates[toCurrency] || 1;

  // Conversion: prix → USD → devise cible
  const priceInUSD = price / rateFrom;
  const convertedPrice = priceInUSD * rateTo;

  // Arrondi à 2 décimales
  return Math.round(convertedPrice * 100) / 100;
}

/**
 * Génère un ID unique
 * @returns ID unique de 9 caractères
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9); // Base36 pour ID court
}

/**
 * Valide une adresse email
 * @param email - Email à valider
 * @returns true si email valide
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regex email standard
  return emailRegex.test(email);
}

/**
 * Valide un numéro de téléphone (format international)
 * @param phone - Numéro à valider
 * @returns true si numéro valide
 */
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s-()]{10,}$/; // Format international simple
  return phoneRegex.test(phone);
}

/**
 * Formate une date en français
 * @param date - Date à formater
 * @returns Date formatée en français
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long', // Mois en toutes lettres
    day: 'numeric', // Jour numérique
  }).format(date);
}

/**
 * Calcule le total du panier
 * @param items - Articles du panier
 * @param currency - Devise pour le calcul
 * @returns Total calculé
 */
export function calculateCartTotal(
  items: Array<{ product: { price: number }; quantity: number }>,
  currency: string
): number {
  return items.reduce((total, item) => {
    const itemTotal = item.product.price * item.quantity;
    return total + itemTotal;
  }, 0);
}

/**
 * Calcule les frais de livraison
 * @param total - Total de la commande
 * @param country - Pays de livraison
 * @returns Frais de livraison
 */
export function calculateShippingCost(total: number, country: string): number {
  const shippingCosts: Record<string, number> = {
    SN: 5000,
    CI: 6000,
    ML: 7000,
    BF: 6500,
    GN: 7000,
    BJ: 6000,
    TG: 6000,
    NE: 8000,
    CM: 7500,
    GA: 8000,
    CG: 8000,
    CD: 9000,
    MG: 10000,
    NG: 7000,
    MA: 5500,
    TN: 5500,
    DZ: 6000,
  };

  const baseCost = shippingCosts[country] || 7000; // Coût par défaut

  // Livraison gratuite si total >= 50,000 XOF
  if (total >= 50000) return 0;

  return baseCost;
}

/**
 * Limite une chaîne à une longueur maximale
 * @param str - Chaîne à limiter
 * @param length - Longueur maximale
 * @returns Chaîne tronquée avec "..."
 */
export function truncateText(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.substr(0, length) + '...';
}

/**
 * Génère un dégradé de couleur basé sur une chaîne
 * @param str - Chaîne pour générer la couleur
 * @returns Couleur hexadécimale
 */
export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  const color = `hsl(${hash % 360}, 70%, 50%)`;
  return color;
}
