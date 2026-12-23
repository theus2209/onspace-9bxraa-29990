import { House, ShoppingBasket, Car, Clapperboard, HeartPulse, GraduationCap, Shapes, Banknote, Laptop, TrendingUp, CircleDollarSign, type LucideIcon } from 'lucide-react';

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Moradia: House, Alimentação: ShoppingBasket, Transporte: Car, Lazer: Clapperboard,
  Saúde: HeartPulse, Educação: GraduationCap, 'Outras despesas': Shapes,
  Salário: Banknote, Freelance: Laptop, Investimentos: TrendingUp, 'Outras receitas': CircleDollarSign,
};
export const DEFAULT_CATEGORY_ICON = Shapes;
