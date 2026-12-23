import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from '@/constants/categoryIcons';

interface CategoryIconProps { category: string }
export default function CategoryIcon({ category }: CategoryIconProps) {
  const Icon = CATEGORY_ICONS[category] || DEFAULT_CATEGORY_ICON;
  return <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-primary" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>;
}
