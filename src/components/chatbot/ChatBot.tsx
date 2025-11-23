'use client';

import { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/Icons';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const BOT_RESPONSES = {
  greeting: [
    "Bonjour ! Je suis l'assistant HT-Global. Comment puis-je vous aider aujourd'hui ?",
    'Salut ! Bienvenue sur HT-Global. Que souhaitez-vous savoir ?',
    'Hello ! Je suis là pour vous aider avec vos questions sur nos produits et services.',
  ],
  products: [
    'Nous proposons une large gamme de produits high-tech : smartphones, ordinateurs, accessoires, électroménager et bien plus !',
    'Nos produits viennent directement de Chine avec des prix compétitifs. Cherchez-vous quelque chose de spécifique ?',
    "Découvrez nos dernières arrivées et promotions flash dans la section 'Nouveautés' !",
  ],
  shipping: [
    "Livraison express de 7 à 15 jours vers toute l'Afrique. Suivi en temps réel inclus !",
    'Nous livrons dans 15 pays africains. Frais de livraison variables selon la destination.',
    "Livraison gratuite à partir de 50,000 XOF ! Suivez votre colis depuis la Chine jusqu'à votre porte.",
  ],
  payment: [
    'Paiements sécurisés acceptés : Orange Money, Wave, PayPal et paiement à la livraison.',
    'Nous acceptons tous les moyens de paiement locaux et internationaux. Transactions 100% sécurisées.',
    'Payez avec Orange Money, Wave, PayPal ou carte bancaire. Paiement à la livraison disponible.',
  ],
  warranty: [
    "Tous nos produits bénéficient d'une garantie de 1 an minimum. Service après-vente local disponible.",
    'Garantie fabricant + protection HT-Global. Assistance technique incluse.',
    'Nous garantissons la qualité de tous nos produits. Retours acceptés sous 14 jours.',
  ],
  default: [
    'Je ne suis pas sûr de comprendre. Pouvez-vous reformuler votre question ?',
    'Je suis spécialisé dans les questions sur nos produits, la livraison et les paiements. Que souhaitez-vous savoir ?',
    'Pour une assistance plus précise, contactez notre service client au +221 33 800 00 00',
  ],
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Bonjour ! Je suis l'assistant HT-Global. Comment puis-je vous aider aujourd'hui ?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (
      lowerMessage.includes('bonjour') ||
      lowerMessage.includes('salut') ||
      lowerMessage.includes('hello')
    ) {
      return BOT_RESPONSES.greeting[
        Math.floor(Math.random() * BOT_RESPONSES.greeting.length)
      ];
    }
    if (
      lowerMessage.includes('produit') ||
      lowerMessage.includes('article') ||
      lowerMessage.includes('achat')
    ) {
      return BOT_RESPONSES.products[
        Math.floor(Math.random() * BOT_RESPONSES.products.length)
      ];
    }
    if (
      lowerMessage.includes('livraison') ||
      lowerMessage.includes('livrer') ||
      lowerMessage.includes('colis')
    ) {
      return BOT_RESPONSES.shipping[
        Math.floor(Math.random() * BOT_RESPONSES.shipping.length)
      ];
    }
    if (
      lowerMessage.includes('paiement') ||
      lowerMessage.includes('payer') ||
      lowerMessage.includes('argent')
    ) {
      return BOT_RESPONSES.payment[
        Math.floor(Math.random() * BOT_RESPONSES.payment.length)
      ];
    }
    if (
      lowerMessage.includes('garantie') ||
      lowerMessage.includes('retour') ||
      lowerMessage.includes('sav')
    ) {
      return BOT_RESPONSES.warranty[
        Math.floor(Math.random() * BOT_RESPONSES.warranty.length)
      ];
    }
    return BOT_RESPONSES.default[
      Math.floor(Math.random() * BOT_RESPONSES.default.length)
    ];
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    'Quels produits proposez-vous ?',
    'Combien de temps pour la livraison ?',
    'Quels moyens de paiement ?',
    'Quelle est votre garantie ?',
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300"
        aria-label="Ouvrir le chat"
      >
        <Icon name="message" size={24} />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center">
            <h3 className="font-semibold">Assistant HT-Global</h3>
            <button onClick={() => setIsOpen(false)}>
              <Icon name="close" size={16} />
            </button>
          </div>

          <div className="h-80 overflow-y-auto p-4 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                } mb-4`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start mb-4">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-4 py-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-gray-200 bg-white">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputText(q);
                    setTimeout(handleSendMessage, 100);
                  }}
                  className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tapez votre message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="chevronRight" size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
