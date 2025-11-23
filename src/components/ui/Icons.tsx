// Icônes professionnelles pour remplacer les émojis
import {
  Smartphone,
  Laptop,
  Headphones,
  Tv,
  Watch,
  Gamepad2,
  Shirt,
  Car,
  Home,
  Heart,
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Star,
  Truck,
  Shield,
  Globe,
  CreditCard,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  MessageCircle,
} from 'lucide-react';

export const Icons = {
  // Produits
  smartphone: Smartphone,
  laptop: Laptop,
  headphones: Headphones,
  tv: Tv,
  watch: Watch,
  gamepad: Gamepad2,
  shirt: Shirt,
  car: Car,
  home: Home,

  // Actions
  heart: Heart,
  cart: ShoppingCart,
  search: Search,
  user: User,
  menu: Menu,
  close: X,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  star: Star,

  // Services
  truck: Truck,
  shield: Shield,
  globe: Globe,
  creditCard: CreditCard,
  phone: Phone,
  mail: Mail,
  mapPin: MapPin,

  // Réseaux sociaux
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  message: MessageCircle,
};

// Composant icône réutilisable
interface IconProps {
  name: keyof typeof Icons;
  size?: number;
  className?: string;
  color?: string;
}

export default function Icon({
  name,
  size = 24,
  className = '',
  color,
}: IconProps) {
  const IconComponent = Icons[name];

  return <IconComponent size={size} className={className} color={color} />;
}
