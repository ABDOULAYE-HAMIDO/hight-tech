// Types principaux pour l'application e-commerce
// Ces types définissent la structure de données de toute l'application

export interface Product {
  id: string; // Identifiant unique du produit
  name: string; // Nom du produit
  description: string; // Description détaillée
  price: number; // Prix en CNY (Yuan Chinois) - référence
  originalPrice?: number; // Prix original pour les promotions
  images: string[]; // Tableau d'URLs des images
  category: string; // Catégorie principale
  subcategory: string; // Sous-catégorie
  brand: string; // Marque du produit
  stock: number; // Quantité en stock
  weight: number; // Poids en kg pour calcul livraison
  dimensions: {
    // Dimensions pour calcul frais
    length: number;
    width: number;
    height: number;
  };
  features: string[]; // Caractéristiques techniques
  rating: number; // Note moyenne (0-5)
  reviewCount: number; // Nombre d'avis
  tags: string[]; // Étiquettes: nouveau, promo, etc.
  isActive: boolean; // Produit actif ou non
  createdAt: Date; // Date de création
  updatedAt: Date; // Date de modification
}

export interface User {
  id: string; // Identifiant unique utilisateur
  email: string; // Email de connexion
  firstName: string; // Prénom
  lastName: string; // Nom
  phone: string; // Numéro de téléphone
  avatar?: string; // Photo de profil
  addresses: Address[]; // Adresses de livraison
  preferredCurrency: string; // Devise préférée (XOF, XAF, etc.)
  preferredLanguage: string; // Langue préférée
  role: 'user' | 'admin'; // Rôle utilisateur
  createdAt: Date; // Date d'inscription
  updatedAt: Date; // Dernière modification
}

export interface Address {
  id: string; // Identifiant adresse
  title: string; // Nom de l'adresse (Maison, Bureau)
  firstName: string; // Prénom pour livraison
  lastName: string; // Nom pour livraison
  street: string; // Rue et numéro
  city: string; // Ville
  country: string; // Pays
  postalCode: string; // Code postal
  phone: string; // Téléphone de contact
  isDefault: boolean; // Adresse par défaut
}

export interface CartItem {
  product: Product; // Produit ajouté au panier
  quantity: number; // Quantité sélectionnée
  selectedColor?: string; // Couleur choisie (optionnel)
  selectedSize?: string; // Taille choisie (optionnel)
}

export interface Cart {
  items: CartItem[]; // Liste des articles
  total: number; // Total du panier
  currency: string; // Devise du panier
}

export interface Order {
  id: string; // Numéro de commande
  userId: string; // ID utilisateur
  items: CartItem[]; // Articles commandés
  total: number; // Montant total
  currency: string; // Devise de la commande
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'; // Statuts
  shippingAddress: Address; // Adresse de livraison
  paymentMethod: string; // Méthode de paiement
  trackingNumber?: string; // Numéro de suivi
  createdAt: Date; // Date de commande
  updatedAt: Date; // Dernière mise à jour
}

export interface Category {
  id: string; // Identifiant catégorie
  name: string; // Nom de la catégorie
  slug: string; // Slug pour URLs
  description: string; // Description
  image: string; // Image de la catégorie
  subcategories: Subcategory[]; // Sous-catégories
  isActive: boolean; // Catégorie active
}

export interface Subcategory {
  id: string; // Identifiant sous-catégorie
  name: string; // Nom
  slug: string; // Slug
  items: string[]; // Types de produits
}

// Type pour le contexte global de l'application
export interface AppState {
  currency: string; // Devise active
  language: string; // Langue active
  user: User | null; // Utilisateur connecté
  cart: CartItem[]; // Panier actuel
  isMenuOpen: boolean; // Menu mobile ouvert
}
