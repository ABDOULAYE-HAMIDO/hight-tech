'use client';

import { useState } from 'react';
import Icon, { Icons } from '@/components/ui/Icons';

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: keyof typeof Icons;
  color: string;
  supportedCountries: string[];
  fees: number;
  processingTime: string;
}

const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'orange-money',
    name: 'Orange Money',
    description: 'Paiement mobile sécurisé via Orange',
    icon: 'phone',
    color: 'text-orange-500',
    supportedCountries: ['SN', 'CI', 'ML', 'BF', 'GN', 'CM'],
    fees: 0.5,
    processingTime: 'Instantané',
  },
  {
    id: 'wave',
    name: 'Wave',
    description: 'Solution de paiement mobile',
    icon: 'creditCard',
    color: 'text-blue-500',
    supportedCountries: ['SN', 'CI'],
    fees: 1,
    processingTime: 'Instantané',
  },
  {
    id: 'mtn-money',
    name: 'MTN Mobile Money',
    description: 'Paiement via MTN',
    icon: 'phone',
    color: 'text-yellow-500',
    supportedCountries: ['CI', 'GH', 'UG', 'RW'],
    fees: 0.5,
    processingTime: 'Instantané',
  },
  {
    id: 'card',
    name: 'Carte Bancaire',
    description: 'Visa, Mastercard, UnionPay',
    icon: 'creditCard',
    color: 'text-purple-500',
    supportedCountries: ['Tous'],
    fees: 2.5,
    processingTime: '2-3 jours',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Paiement international sécurisé',
    icon: 'creditCard',
    color: 'text-blue-400',
    supportedCountries: ['Tous'],
    fees: 3.5,
    processingTime: 'Instantané',
  },
  {
    id: 'cod',
    name: 'Paiement à la Livraison',
    description: 'Payez quand vous recevez votre colis',
    icon: 'truck',
    color: 'text-green-500',
    supportedCountries: ['SN', 'CI', 'ML', 'BF'],
    fees: 2,
    processingTime: 'À la livraison',
  },
];

interface PaymentMethodsProps {
  selectedCountry: string;
  onPaymentSelect: (method: PaymentMethod) => void;
}

export default function PaymentMethods({
  selectedCountry,
  onPaymentSelect,
}: PaymentMethodsProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  // Filtrer les méthodes par pays
  const availableMethods = PAYMENT_METHODS.filter(
    (method) =>
      method.supportedCountries.includes('Tous') ||
      method.supportedCountries.includes(selectedCountry)
  );

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method.id);
    onPaymentSelect(method);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        Choisissez votre mode de paiement
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availableMethods.map((method) => (
          <div
            key={method.id}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${
              selectedMethod === method.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => handleMethodSelect(method)}
          >
            {/* En-tête */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center ${method.color}`}
                >
                  <Icon name={method.icon} size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{method.name}</h4>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </div>
              </div>

              {/* Radio button */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === method.id
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                }`}
              >
                {selectedMethod === method.id && (
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                )}
              </div>
            </div>

            {/* Détails */}
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Frais:</span>
                <span className="font-semibold">{method.fees}%</span>
              </div>
              <div className="flex justify-between">
                <span>Traitement:</span>
                <span className="font-semibold">{method.processingTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Pays supportés:</span>
                <span className="font-semibold">
                  {method.supportedCountries.length} pays
                </span>
              </div>
            </div>

            {/* Badge de sécurité */}
            <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-200">
              <Icon name="shield" size={16} className="text-green-500" />
              <span className="text-xs text-gray-500">
                Paiement 100% sécurisé
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Informations de sécurité */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
        <div className="flex items-start space-x-3">
          <Icon name="shield" size={20} className="text-blue-500 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">
              Paiements Sécurisés
            </h4>
            <p className="text-blue-800 text-sm">
              Tous les paiements sont cryptés et sécurisés. Nous ne stockons
              jamais vos informations de carte bancaire. Certification PCI DSS
              niveau 1.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
