import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { searchProducts, type Product } from '../services/productService';
import Navbar from '../components/Navbar';
import AddToCartButton from '../components/AddToCartButton';
import PageLoader from '../components/PageLoader';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (query) {
        setIsLoading(true);
        try {
          const results = await searchProducts(query);
          setProducts(results);
        } catch (error) {
          console.error("Error fetching search results:", error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setProducts([]);
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  if (isLoading) {
    return <PageLoader message="Searching products…" />;
  }

  return (
    <>
      <Navbar />
      <div className="bg-gray-100 min-h-screen pb-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        <div className="flex flex-col md:flex-row gap-4">
          {/* No Sidebar - Full Width */}

          {/* Main Results Area */}
          <div className="flex-1">
            {/* Header / Sort Options */}
            <div className="mb-6">
              <div className="text-sm text-gray-500 flex items-center space-x-2">
                <Link to="/" className="hover:text-blue-600 transition-colors cursor-pointer">Home</Link>
                <span>{'>'}</span>
                <span>Search Results</span>
                <span>{'>'}</span>
                <span className="text-gray-900 font-medium">"{query}"</span>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {products.length > 0 ? (
                products.map((product) => (
                  <Link 
                    to={`/product/${product.id}`} 
                    key={product.id} 
                    className="w-full border border-gray-200 rounded-md hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col group cursor-pointer bg-white overflow-hidden"
                  >
                    <div className="aspect-square bg-transparent flex items-center justify-center relative overflow-hidden h-[180px]">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="flex flex-col flex-grow p-4 pt-2">
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest mb-1 font-medium">{product.subcategory || 'Search Results'}</p>
                      <h3 className="text-xs font-bold text-gray-900 line-clamp-2 group-hover:text-[#10564F] transition mb-1.5 h-8">
                        {product.name}
                      </h3>
                      
                      <div className="flex items-center mb-2">
                        <div className="flex text-[#10564F] text-[10px]">
                          <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                        </div>
                        <span className="text-gray-400 text-[10px] ml-1">{(product.reviewsCount || 15)} Reviews</span>
                      </div>

                      <div className="text-[11px] text-gray-700 mb-3 flex items-center">
                        <span className="font-semibold mr-1">In Stock:</span> 
                        <span className="text-[#10564F] font-bold">{product.inStockCount || 20}</span>
                      </div>

                      <div className="mt-auto">
                        <div className="flex items-end mb-3">
                          <span className="text-base font-bold text-[#10564F]">${(product.price || 0).toFixed(2)}</span>
                          <span className="text-[11px] text-gray-400 line-through ml-2 mb-0.5">${((product.price || 0) * 1.15).toFixed(2)}</span>
                        </div>
                        
                        <AddToCartButton product={product} className="text-xs py-2 px-3" />
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full p-8 text-center">
                  <img src="/images/no-results.png" alt="No results" className="mx-auto h-32 mb-4 opacity-50" onError={(e) => e.currentTarget.style.display = 'none'} />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Sorry, no results found!</h3>
                  <p className="text-gray-500">Please check the spelling or try searching for something else</p>
                </div>
              )}
            </div>
            
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
