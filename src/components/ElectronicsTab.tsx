import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../services/productService';
import { useQuery } from '@tanstack/react-query';
import { getProductsByCategory } from '../services/productService';
import AddToCartButton from './AddToCartButton';
import PageLoader from './PageLoader';

const generateSlug = (id: number | string, name: string) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  return `${id}-${slug}`;
};

interface SubcategoryCircleProps {
  name: string;
  active: boolean;
  onClick: () => void;
}

function SubcategoryCircle({ name, active, onClick }: SubcategoryCircleProps) {
  const { data: products } = useQuery<Product[]>({
    queryKey: ['subcategory-image', name],
    queryFn: () => getProductsByCategory(name),
    staleTime: 1000 * 60 * 15, // Cache for 15 minutes
  });

  const firstImage = products && products.length > 0 
    ? products[0].image 
    : 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&q=80'; // fallback

  return (
    <div 
      className="cursor-pointer group flex flex-col items-center flex-shrink-0"
      onClick={onClick}
    >
      <div className={`rounded-full overflow-hidden w-28 h-28 md:w-32 md:h-32 border-4 shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105 flex items-center justify-center bg-white ${active ? 'border-[#10564F]' : 'border-white'}`}>
        <img src={firstImage} alt={name} className="w-full h-full object-contain p-3" />
      </div>
      <h3 className={`mt-3 text-sm font-semibold transition-colors ${active ? 'text-[#10564F]' : 'text-gray-800 group-hover:text-[#10564F]'}`}>{name}</h3>
    </div>
  );
}

export default function ElectronicsTab() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedSub, setSelectedSub] = useState<string>('All');

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const banners = [
    { id: 1, src: '/images/Electronics1.webp', alt: 'Premium Laptops' },
    { id: 2, src: '/images/Electronics2.webp', alt: 'Audio Accessories' },
    { id: 3, src: '/images/Electronics3.webp', alt: 'Cool Tech Gadgets' },
  ];

  const subcategories = [
    { name: 'Laptops' },
    { name: 'Tablets' },
    { name: 'Audio' },
    { name: 'Wearables' },
  ];

  const categoryToFetch = selectedSub === 'All' ? 'Electronics' : selectedSub;
  const { data: apiProducts, isLoading } = useQuery<Product[]>({
    queryKey: ['products-category-electronics', categoryToFetch],
    queryFn: () => getProductsByCategory(categoryToFetch),
  });

  const displayProducts = apiProducts || [];

  if (isLoading) {
    return <PageLoader message="Loading products…" />;
  }

  return (
    <div className="animate-in fade-in duration-500">
      {/* Electronics Banners */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 mt-6 relative group">
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {banners.map((banner) => (
            <div key={banner.id} className="min-w-full snap-center flex-shrink-0 cursor-pointer rounded-xl overflow-hidden shadow-sm relative bg-[#f8f9fa] flex items-center justify-center">
              <img src={banner.src} alt={banner.alt} className="w-full h-[140px] sm:h-[220px] md:h-[320px] lg:h-[400px] object-cover object-center" />
            </div>
          ))}
        </div>
        
        <button 
          onClick={() => scroll('left')}
          className="absolute top-1/2 left-8 transform -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 z-10"
        >
          <ChevronLeft className="h-6 w-6 text-gray-800" />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute top-1/2 right-8 transform -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 z-10"
        >
          <ChevronRight className="h-6 w-6 text-gray-800" />
        </button>
      </div>

      {/* Sub Categories */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mb-8 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
          {selectedSub !== 'All' && (
            <button 
              onClick={() => setSelectedSub('All')}
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              Clear Filter
            </button>
          )}
        </div>
        <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
          {subcategories.map((sub) => (
            <SubcategoryCircle 
              key={sub.name}
              name={sub.name}
              active={selectedSub === sub.name}
              onClick={() => setSelectedSub(selectedSub === sub.name ? 'All' : sub.name)}
            />
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          {selectedSub === 'All' ? 'Best Deals on Electronics' : `${selectedSub} Deals`}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
              <Link to={`/product/${generateSlug(product.id, product.name)}`} key={product.id} className="border border-gray-200 rounded-md hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col group cursor-pointer bg-white overflow-hidden">
                <div className="aspect-square bg-transparent flex items-center justify-center relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain p-4 group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="flex flex-col flex-grow p-5 pt-0">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1.5 font-medium">{product.subcategory}</p>
                  <h3 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#10564F] transition mb-2">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center mb-2">
                    <div className="flex text-[#10564F] text-[11px]">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                    <span className="text-gray-400 text-[11px] ml-1.5">{product.reviewsCount || 10} Reviews</span>
                  </div>

                  <div className="text-xs text-gray-800 mb-3 flex items-center">
                    <span className="font-semibold mr-1">In Stock</span> 
                    <span className="text-[#10564F] font-bold">{product.inStockCount || 15}</span>
                  </div>

                  <div className="mt-auto">
                    <div className="flex items-end mb-4">
                      <span className="text-lg font-bold text-[#10564F]">${product.price.toFixed(2)}</span>
                      <span className="text-xs text-gray-400 line-through ml-2 mb-1">${(product.price * 1.2).toFixed(2)}</span>
                    </div>
                    
                    <AddToCartButton product={product} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
      </div>
    </div>
  );
}
