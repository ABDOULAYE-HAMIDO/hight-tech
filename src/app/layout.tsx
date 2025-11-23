import type { Metadata, Viewport } from 'next'; // Types Next.js pour SEO et viewport
import { Inter, Poppins } from 'next/font/google'; // Polices Google optimisées
import './globals.css'; // Styles globaux Tailwind
import { AppProvider } from '@/context/AppContext'; // Contexte global
import ChatBot from '@/components/chatbot/ChatBot';

// Configuration de la police Inter pour le texte principal
const inter = Inter({
  subsets: ['latin'], // Sous-ensemble de caractères latin
  display: 'swap', // Optimisation du chargement des polices
  variable: '--font-inter', // Variable CSS pour utilisation personnalisée
});

// Configuration de la police Poppins pour les titres
const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'], // Poids de police disponibles
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins', // Variable CSS pour les titres
});

// Métadonnées SEO pour le référencement
export const metadata: Metadata = {
  title: {
    default: 'HT-Global Marketplace - Chine ⇄ Afrique', // Titre par défaut
    template: '%s | HT-Global Marketplace', // Template pour les pages enfants
  },
  description:
    'Plateforme e-commerce internationale premium. Achetez des produits high-tech de Chine avec livraison garantie partout en Afrique. Prix direct usine, paiements sécurisés, support multilingue.',
  keywords: [
    // Mots-clés pour le référencement
    'e-commerce Chine Afrique',
    'produits high-tech',
    'téléphones Chine',
    'livraison Afrique',
    'achat en ligne Afrique',
    'électronique pas cher',
    'marketplace internationale',
    'HT-Global',
    'Chine Afrique commerce',
  ],
  authors: [{ name: 'HT-Global Team' }], // Auteur du site
  creator: 'HT-Global', // Créateur
  publisher: 'HT-Global Marketplace', // Éditeur
  formatDetection: {
    // Détection automatique des formats
    telephone: true, // Détection des numéros de téléphone
    email: true, // Détection des emails
    address: true, // Détection des adresses
  },
  metadataBase: new URL('https://ht-global-marketplace.com'), // URL de base pour les métadonnées
  alternates: {
    canonical: '/', // URL canonique
    languages: {
      // Langues alternatives
      'fr-FR': '/fr',
      'en-US': '/en',
    },
  },
  openGraph: {
    // Métadonnées pour Facebook et LinkedIn
    type: 'website',
    locale: 'fr_FR',
    url: 'https://ht-global-marketplace.com',
    siteName: 'HT-Global Marketplace',
    title: 'HT-Global Marketplace - Chine ⇄ Afrique',
    description:
      "Votre pont e-commerce entre la Chine et l'Afrique. Produits high-tech au meilleur prix.",
    images: [
      {
        url: '/images/og-image.jpg', // Image pour les réseaux sociaux
        width: 1200,
        height: 630,
        alt: 'HT-Global Marketplace - Plateforme e-commerce internationale',
      },
    ],
  },
  twitter: {
    // Métadonnées pour Twitter
    card: 'summary_large_image',
    title: 'HT-Global Marketplace - Chine ⇄ Afrique',
    description: "Plateforme e-commerce entre la Chine et l'Afrique",
    images: ['/images/twitter-image.jpg'],
    creator: '@htglobal',
  },
  robots: {
    // Instructions pour les robots d'indexation
    index: true, // Autorise l'indexation
    follow: true, // Autorise le suivi des liens
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Vérification pour les outils webmaster
    google: 'votre-code-google-verification', // À remplacer
    yandex: 'votre-code-yandex', // Pour Yandex Webmaster
  },
};

// Configuration du viewport pour le responsive design
export const viewport: Viewport = {
  width: 'device-width', // Prend la largeur de l'appareil
  initialScale: 1.0, // Zoom initial à 100%
  maximumScale: 1.0, // Empêche le zoom sur mobile
  userScalable: false, // Désactive le zoom manuel
  themeColor: '#2563eb', // Couleur de la barre de navigation mobile (bleu-600)
};

// Layout racine de l'application Next.js
export default function RootLayout({
  children, // Les pages enfants qui seront rendues
}: {
  children: React.ReactNode; // Type TypeScript pour les enfants React
}) {
  return (
    // Langue HTML définie sur français
    <html lang="fr" className="scroll-smooth">
      {' '}
      {/* Scroll fluide pour les ancres */}
      <body
        className={
          // Fusion des classes de police et styles de base
          `${inter.variable} ${poppins.variable} ${inter.className} 
          antialiased bg-gray-50 text-gray-900 min-h-screen`
        }
      >
        {/* Provider du contexte global qui englobe toute l'app */}
        <AppProvider>
          {/* Structure principale en flex column pour le sticky footer */}
          <div className="min-h-screen flex flex-col">
            {children} {/* Contenu des pages */}
          </div>
        </AppProvider>
        <AppProvider>
          <div className="min-h-screen flex flex-col">{children}</div>
          <ChatBot /> {/* Ajouter cette ligne */}
        </AppProvider>

        {/* Scripts de analytics (à ajouter plus tard) */}
        {/* <GoogleAnalytics /> */}
      </body>
    </html>
  );
}
