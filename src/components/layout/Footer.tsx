'use client';

import Link from 'next/link';
import Icon from '@/components/ui/Icons';
import { useApp } from '@/context/AppContext';
import { SUPPORTED_CURRENCIES, SUPPORTED_LANGUAGES } from '@/lib/constants';

export default function Footer() {
  const { state, setCurrency, setLanguage } = useApp();
  const currentYear = new Date().getFullYear();

  // Logos de paiement (CDN) - Option B : CDN public (remplaçables)
  const PAYMENT_LOGOS = [
    {
      id: 'paypal',
      src: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg',
      alt: 'PayPal',
    },
    {
      id: 'visa',
      src: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_2014_logo_detail.svg',
      alt: 'Visa',
    },
    {
      id: 'mastercard',
      src: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
      alt: 'Mastercard',
    },
    {
      id: 'orange-money',
      src: 'https://upload.wikimedia.org/wikipedia/commons/2/28/Orange_Money_Logo.png',
      alt: 'Orange Money',
    },
    {
      id: 'wave',
      src: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Wave_Senegal_logo.png',
      alt: 'Wave',
    },
    {
      id: 'mtn',
      src: 'https://upload.wikimedia.org/wikipedia/commons/8/80/MTN_logo.svg',
      alt: 'MTN Mobile Money',
    },
  ];

  const footerSections = [
    {
      title: 'Boutique',
      links: [
        { name: 'Nouveaux Produits', href: '/new-arrivals' },
        { name: 'Promotions Flash', href: '/flash-deals' },
        { name: 'Meilleures Ventes', href: '/best-sellers' },
        { name: 'Catégories', href: '/categories' },
        { name: 'Marques', href: '/brands' },
      ],
    },
    {
      title: 'Informations',
      links: [
        { name: 'À Propos', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'Livraison', href: '/shipping' },
        { name: 'Paiements', href: '/payments' },
        { name: 'Retours', href: '/returns' },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: "Centre d'Aide", href: '/help' },
        { name: 'FAQ', href: '/faq' },
        { name: 'Guide des Tailles', href: '/size-guide' },
        { name: 'État des Commandes', href: '/track-order' },
        { name: 'Service Client', href: '/customer-service' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { name: 'Conditions Générales', href: '/terms' },
        { name: 'Politique de Confidentialité', href: '/privacy' },
        { name: 'Cookies', href: '/cookies' },
        { name: 'Mentions Légales', href: '/legal' },
        { name: 'CGV', href: '/terms-of-sale' },
      ],
    },
  ];

  const socialMedia = [
    {
      name: 'Facebook',
      icon: 'facebook' as const,
      url: 'https://facebook.com/htglobal',
    },
    {
      name: 'Instagram',
      icon: 'instagram' as const,
      url: 'https://instagram.com/htglobal',
    },
    {
      name: 'Twitter',
      icon: 'twitter' as const,
      url: 'https://twitter.com/htglobal',
    },
    {
      name: 'YouTube',
      icon: 'youtube' as const,
      url: 'https://youtube.com/htglobal',
    },
    {
      name: 'LinkedIn',
      icon: 'linkedin' as const,
      url: 'https://linkedin.com/company/htglobal',
    },
    {
      name: 'TikTok',
      icon: 'message' as const,
      url: 'https://tiktok.com/@htglobal',
    }, // fallback icon
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">HT</span>
              </div>
              <div>
                <div className="font-bold text-2xl text-white">HT-Global</div>
                <div className="text-gray-400 text-sm">Chine ⇄ Afrique</div>
              </div>
            </Link>

            <p className="text-gray-400 max-w-md text-lg">
              Plateforme e-commerce pour produits high-tech Chine→Afrique.
              Qualité, prix compétitifs, livraison fiable.
            </p>

            <div className="pt-4">
              <h4 className="font-semibold text-white mb-3">Suivez-nous</h4>
              <div className="flex space-x-3">
                {socialMedia.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center text-white transition-all duration-200 transform hover:scale-110"
                    aria-label={s.name}
                  >
                    <Icon name={s.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-2">Restez Informé</h3>
            <p className="text-gray-400 mb-4">
              Recevez nos offres et nouveautés en avant-première
            </p>

            <form className="space-y-3">
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  S'inscrire
                </button>
              </div>
              <p className="text-gray-500 text-xs">
                <Icon name="shield" size={12} className="inline mr-1" />
                Nous respectons votre vie privée.
              </p>
            </form>

            <div className="mt-6 space-y-2">
              <div className="flex items-center space-x-3 text-sm text-gray-400">
                <Icon name="phone" size={16} />
                <span>+221 33 800 00 00</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-400">
                <Icon name="mail" size={16} />
                <span>contact@ht-global.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-400">
                <Icon name="mapPin" size={16} />
                <span>Dakar, Sénégal</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 mb-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-lg mb-4 text-white border-b border-gray-700 pb-2">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 group"
                    >
                      <Icon
                        name="chevronRight"
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white border-b border-gray-700 pb-2 flex items-center">
              <Icon name="globe" size={18} className="mr-2" />
              Pays Desservis
            </h3>
            <div className="grid grid-cols-2 gap-1 text-sm">
              {[
                'Sénégal',
                "Côte d'Ivoire",
                'Mali',
                'Burkina Faso',
                'Guinée',
                'Bénin',
                'Togo',
                'Niger',
                'Cameroun',
                'Gabon',
                'Congo',
                'Nigeria',
                'Maroc',
                'Tunisie',
                'Algérie',
              ].map((country) => (
                <div
                  key={country}
                  className="text-gray-400 hover:text-white transition-colors flex items-center"
                >
                  <Icon name="mapPin" size={12} className="mr-1" />
                  {country}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 my-8"></div>

        <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
          <div className="text-gray-400 text-sm flex items-center space-x-4">
            <span>
              © {currentYear} HT-Global Marketplace. Tous droits réservés.
            </span>
            <div className="flex space-x-2 items-center">
              <Icon name="shield" size={14} className="text-green-400" />
              <span className="text-green-400">Site sécurisé</span>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Icon name="creditCard" size={16} className="text-gray-400" />
              <select
                value={state.currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-gray-800 text-white border border-gray-600 rounded px-2 py-1 text-sm"
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.symbol} {c.code}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <Icon name="globe" size={16} className="text-gray-400" />
              <select
                value={state.language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gray-800 text-white border border-gray-600 rounded px-2 py-1 text-sm"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-gray-400 text-sm">Paiements sécurisés:</span>
            <div className="flex space-x-2 items-center">
              {PAYMENT_LOGOS.map((logo) => (
                <img
                  key={logo.id}
                  src={logo.src}
                  alt={logo.alt}
                  className="w-10 h-6 object-contain bg-gray-800 p-1 rounded"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center space-x-6 mt-8 pt-8 border-t border-gray-800">
          {[
            {
              icon: 'shield',
              text: 'Paiement Sécurisé',
              color: 'text-green-400',
            },
            { icon: 'truck', text: 'Livraison Rapide', color: 'text-blue-400' },
            {
              icon: 'creditCard',
              text: 'Retours Faciles',
              color: 'text-purple-400',
            },
            { icon: 'phone', text: 'Support 24/7', color: 'text-orange-400' },
            {
              icon: 'star',
              text: 'Meilleur Prix Garanti',
              color: 'text-yellow-400',
            },
          ].map((badge, idx) => (
            <div
              key={idx}
              className={`flex items-center space-x-1 text-sm ${badge.color}`}
            >
              <Icon name={badge.icon as any} size={14} />
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-3 lg:hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Icon name="smartphone" size={16} />
            <span>Téléchargez notre application mobile</span>
            <span className="underline">Disponible bientôt</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
