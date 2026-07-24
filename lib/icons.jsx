import {
  Flame, Zap, Swords, Bird, Crown,
  Trophy, Medal, Star, Sparkles, Target, Shield, CircleDot,
  MapPin, Phone, Mail, Camera, Map, Calendar,
  CheckCircle2, X, Menu, ChevronRight,
  Users, Timer, TrendingUp, Award,
  Sun, Moon, Circle, Hand
} from 'lucide-react';

export const teamLogoMap = {
  'Flame': Flame,
  'Zap': Zap,
  'Swords': Swords,
  'Bird': Bird,
  'Crown': Crown,
};

export const awardIconMap = {
  'Trophy': Trophy,
  'Medal': Medal,
  'Target': Target,
  'Hand': Hand,
  'Star': Star,
  'Sparkles': Sparkles,
};

export const uiIconMap = {
  'MapPin': MapPin,
  'Phone': Phone,
  'Mail': Mail,
  'Camera': Camera,
  'Map': Map,
  'Calendar': Calendar,
  'CheckCircle2': CheckCircle2,
  'X': X,
  'Menu': Menu,
  'Crown': Crown,
  'Trophy': Trophy,
  'Medal': Medal,
  'Star': Star,
  'CircleDot': CircleDot,
  'Shield': Shield,
  'Target': Target,
  'Flame': Flame,
  'Zap': Zap,
  'Swords': Swords,
  'Bird': Bird,
  'Sparkles': Sparkles,
  'Users': Users,
  'Timer': Timer,
  'TrendingUp': TrendingUp,
  'Award': Award,
  'Sun': Sun,
  'Moon': Moon,
  'Hand': Hand,
};

export function getIcon(name, props = {}) {
  const Icon = uiIconMap[name] || CircleDot;
  return <Icon {...props} />;
}
