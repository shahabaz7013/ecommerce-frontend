import { useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getProductsByCategory } from '../services/productService';
import AddToCartButton from './AddToCartButton';
import type { Product } from '../services/productService';

const getImageUrl = (name: string) => {
  const lowerName = name.toLowerCase();
  
  // Custom AI Generated Images (Top 10)
  if (lowerName.includes('iphone 15 pro')) return '/images/products/iphone15pro.webp';
  if (lowerName.includes('s24 ultra')) return '/images/products/s24ultra.webp';
  if (lowerName.includes('oneplus 12')) return '/images/products/oneplus12.webp';
  if (lowerName.includes('pixel 8 pro')) return '/images/products/pixel8pro.webp';
  if (lowerName.includes('nothing phone')) return '/images/products/nothing2a.webp';
  
  if (lowerName.includes('macbook air')) return '/images/products/MacBook Air.webp';
  if (lowerName.includes('dell xps')) return '/images/products/Dell XPS 15.webp';
  if (lowerName.includes('hp pavilion')) return '/images/products/hp pavalion.webp';
  if (lowerName.includes('ipad air')) return '/images/products/Apple iPad Air.webp';
  if (lowerName.includes('tab s9')) return '/images/products/Samsung Galaxy Tab.webp';

  // Hand-picked non-repeating images for the rest
  if (lowerName.includes('lg 8 kg')) return '/images/products/LG 8 Kg 5 Star Inverter Washing Machine.webp';
  if (lowerName.includes('samsung 7 kg')) return '/images/products/Samsung 7 Kg 5 Star Washing Machine.webp';
  if (lowerName.includes('bosch 8 kg')) return '/images/products/Bosch 8 Kg Inverter Washing Machine.webp';
  if (lowerName.includes('ifb 6 kg')) return '/images/products/IFB 6 Kg 5 Star Washing Machine.webp';
  if (lowerName.includes('whirlpool')) return '/images/products/Whirlpool 7.5 Kg 5 Star Washing Machine.webp';
 
  if (lowerName.includes('sony wh')) return '/images/products/Sony WH-1000XM5 Bluetooth Headphones.webp';
  if (lowerName.includes('airpods pro')) return '/images/products/Apple AirPods Pro (2nd Gen).webp';
  if (lowerName.includes('jbl flip')) return '/images/products/JBL Flip 6 Portable Bluetooth Speaker.webp';
  if (lowerName.includes('bose quietcomfort')) return '/images/products/Bose  Earbuds.webp';
  if (lowerName.includes('galaxy buds')) return '/images/products/Samsung Galaxy Buds 2 Pro.webp';
  
  return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80';
};

const generateSlug = (id: number | string, name: string) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  return `${id}-${slug}`;
};

interface ProductRowProps {
  title: string;
  category: string;
  onViewAll?: () => void;
}

function ProductRow({ title, category, onViewAll }: ProductRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['products-row', category],
    queryFn: () => getProductsByCategory(category),
  });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth * 0.7 : clientWidth * 0.7;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <div className="mb-12">
        <h2 className="text-xl font-bold mb-6 text-gray-900 border-l-4 border-[#10564F] pl-3">{title}</h2>
        <div className="flex space-x-6 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="min-w-[280px] w-[280px] h-[380px] bg-gray-100 animate-pulse rounded-md"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900 border-l-4 border-[#10564F] pl-3">{title}</h2>
        {onViewAll && (
          <button 
            onClick={onViewAll}
            className="text-[#10564F] hover:underline cursor-pointer font-semibold text-xs transition"
          >
            View All
          </button>
        )}
      </div>
      
      <div className="relative group">
        {/* Left Scroll Button */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2.5 rounded-full shadow-lg z-10 opacity-0 group-hover:opacity-100 transition duration-300 border border-gray-200"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div 
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {products.slice(0, 10).map((product) => (
            <Link 
              to={`/product/${generateSlug(product.id, product.name)}`} 
              key={product.id} 
              className="min-w-[280px] w-[280px] border border-gray-200 rounded-md hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col group cursor-pointer bg-white overflow-hidden snap-start"
            >
              <div className="aspect-square bg-transparent flex items-center justify-center relative overflow-hidden h-[180px]">
                <img 
                  src={product.image || getImageUrl(product.name)} 
                  alt={product.name} 
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="flex flex-col flex-grow p-4 pt-2">
                <p className="text-[9px] text-gray-400 uppercase tracking-widest mb-1 font-medium">{product.subcategory || category}</p>
                <h3 className="text-xs font-bold text-gray-900 line-clamp-2 group-hover:text-[#10564F] transition mb-1.5 h-8">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-2">
                  <div className="flex text-[#10564F] text-[10px]">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  </div>
                  <span className="text-gray-400 text-[10px] ml-1">5 Reviews</span>
                </div>

                <div className="text-[11px] text-gray-700 mb-3 flex items-center">
                  <span className="font-semibold mr-1">In Stock:</span> 
                  <span className="text-[#10564F] font-bold">{Number(product.id) * 7 % 50 + 10}</span>
                </div>

                <div className="mt-auto">
                  <div className="flex items-end mb-3">
                    <span className="text-base font-bold text-[#10564F]">${product.price.toFixed(2)}</span>
                    <span className="text-[11px] text-gray-400 line-through ml-2 mb-0.5">${(product.price * 1.2).toFixed(2)}</span>
                  </div>
                  
                  <AddToCartButton product={product} className="text-xs py-2 px-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Right Scroll Button */}
        <button 
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2.5 rounded-full shadow-lg z-10 opacity-0 group-hover:opacity-100 transition duration-300 border border-gray-200"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

interface ProductListProps {
  onViewAll?: (categoryName: string) => void;
}

export default function ProductList({ onViewAll }: ProductListProps) {
  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 mt-6">
      <ProductRow title="Top Deals on Mobiles" category="Mobiles" onViewAll={() => onViewAll?.("Mobiles")} />
      <ProductRow title="Premium Laptops & Notebooks" category="Laptops" onViewAll={() => onViewAll?.("Electronics")} />
      <ProductRow title="Headsets & Audio Accessories" category="Audio" onViewAll={() => onViewAll?.("Electronics")} />
      <ProductRow title="Washing Machines & Cleaners" category="Washing Machines" onViewAll={() => onViewAll?.("Appliances")} />
      <ProductRow title="Trending Fashion & Apparel" category="Fashion" onViewAll={() => onViewAll?.("Fashion")} />
    </div>
  );
}
