import { useQuery } from '@tanstack/react-query';
import {
  PackageSearch,
  Shirt,
  Smartphone,
  Sparkles,
  Monitor,
  Home,
  Zap
} from 'lucide-react';
import api from '../services/api';

const DEFAULT_CATEGORIES: Category[] = [
  { id: 1, name: "For You", icon: "PackageSearch" },
  { id: 2, name: "Fashion", icon: "Shirt" },
  { id: 3, name: "Mobiles", icon: "Smartphone" },
  { id: 4, name: "Beauty", icon: "Sparkles" },
  { id: 5, name: "Electronics", icon: "Monitor" },
  { id: 6, name: "Home", icon: "Home" },
  { id: 7, name: "Appliances", icon: "Zap" }
];

const iconMap: Record<string, any> = {
  PackageSearch,
  Shirt,
  Smartphone,
  Sparkles,
  Monitor,
  Home,
  Zap
};
export interface Category {
  id: number;
  name: string;
  icon: string;
}


interface CategoryMenuProps {
  activeCategory: number;
  setActiveCategory: (id: number) => void;
  setActiveCategoryName: (name: string) => void;
}

export default function CategoryMenu({ activeCategory, setActiveCategory, setActiveCategoryName }: CategoryMenuProps) {
  const fetchCategories = async () => {
    try {
      const { data } = await api.get("/categories");
      if (data && data.length >= 7) {
        return data;
      }
      return DEFAULT_CATEGORIES;
    } catch (e) {
      return DEFAULT_CATEGORIES;
    }
  };

  const { data: categories } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    initialData: DEFAULT_CATEGORIES,
  });
  
  return (
    <div className="bg-white border-b sticky top-20 md:top-12 z-40">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between space-x-4 overflow-x-auto py-1 scrollbar-hide">

         {categories?.map((cat) => {
  const Icon = iconMap[cat.icon];
  const isActive = activeCategory === cat.id;

  return (
    <div
      key={cat.id}
      onClick={() => {
        setActiveCategory(cat.id);
        setActiveCategoryName(cat.name);
      }}
      className="flex flex-col items-center justify-center min-w-[70px] cursor-pointer group"
    >
      <div
        className={`p-1.5 rounded-xl mb-0.5 transition-all duration-200 ${
          isActive
            ? 'bg-blue-100 text-shopkart-light'
            : 'text-gray-600 hover:text-shopkart-light hover:bg-gray-100'
        }`}
      >
        {Icon && <Icon className="w-5 h-5 stroke-[1.5]" />}
      </div>

      <span
        className={`text-[11px] font-semibold whitespace-nowrap ${
          isActive
            ? 'text-black border-b-2 border-blue-500 pb-1'
            : 'text-gray-700'
        }`}
      >
        {cat.name}
      </span>
    </div>
  );

          })}
        </div>
      </div>
    </div>
  );
}
