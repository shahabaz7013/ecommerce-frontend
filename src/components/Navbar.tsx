import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, UserCircle, ShoppingCart, MoreVertical } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { searchProducts } from '../services/productService';
import type { Product } from '../services/productService';

function UserAvatar({ user, size }: { user: any; size: 'sm' | 'md' }) {
  const [imageError, setImageError] = useState(false);
  const firstLetter = user?.name ? user.name.trim().charAt(0).toUpperCase() : 'U';
  const sizeClasses = size === 'sm' ? 'w-6 h-6 text-xs' : 'w-8 h-8 text-sm';

  if (user?.picture && !imageError) {
    return (
      <img
        src={user.picture}
        alt={user.name}
        onError={() => setImageError(true)}
        className={`${sizeClasses} rounded-full border object-cover`}
      />
    );
  }

  return (
    <div className={`${sizeClasses} rounded-full bg-purple-600 text-white flex items-center justify-center font-bold shadow-sm`}>
      {firstLetter}
    </div>
  );
}

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const { user, logout, loginWithGoogle } = useAuth();
  const { cartCount } = useCart();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        const results = await searchProducts(searchQuery);
        setSearchResults(results);
        setIsSearching(false);
        setShowResults(true);
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);



  const displayName = user?.name?.trim().split(' ').pop() || '';

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-0 md:h-12 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-0">
        
        {/* Top Row: Logo & Mobile Actions */}
        <div className="flex items-center justify-between w-full md:w-auto">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <img src="/images/logo.svg" alt="Shopkart Logo" className="h-8 md:h-11 w-auto object-contain" />
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center space-x-4 md:hidden text-gray-700">
            {user ? (
              <div className="relative">
                <button onClick={() => setShowMenu(!showMenu)} className="flex items-center">
                  <UserAvatar user={user} size="sm" />
                </button>
                {showMenu && (
                  <div className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow-lg z-50">
                    <button onClick={logout} className="w-full text-left px-3 py-1.5 hover:bg-gray-100 text-xs text-red-500">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={loginWithGoogle} className="flex items-center text-gray-600 hover:text-shopkart-light">
                <UserCircle className="h-5 w-5" />
              </button>
            )}
            <Link to="/cart" className="flex items-center hover:text-shopkart-light relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-0.5 leading-none">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search Bar - Responsive */}
        <div className="w-full md:flex-1 md:max-w-2xl md:mx-8 relative" ref={searchRef}>
          <div className="relative">
            <button 
              className="absolute inset-y-0 right-0 pr-3 flex items-center z-10 cursor-pointer group"
              onClick={() => {
                if (searchQuery.trim()) {
                  setShowResults(false);
                  navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
            >
              <Search className="h-4 md:h-5 w-4 md:w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => { if (searchQuery.trim()) setShowResults(true); }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  setShowResults(false);
                  navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
              placeholder="Search for Products, Brands and More"
              className="block w-full pl-3 pr-9 py-1.5 text-xs md:text-sm border border-transparent rounded-md bg-blue-50 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-150"
            />
          </div>
          
          {/* Search Results Dropdown */}
          {showResults && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-[400px] overflow-y-auto">
              {isSearching ? (
                <div className="p-4 text-center text-sm text-gray-500">Searching...</div>
              ) : searchResults.length > 0 ? (
                <div className="flex flex-col">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                      onClick={() => {
                        setShowResults(false);
                        setSearchQuery('');
                        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                      }}
                    >
                      <img src={product.image} alt={product.name} className="w-10 h-10 object-contain rounded mr-3 bg-white" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate">{product.name}</h4>
                        <p className="text-xs text-gray-500 truncate">{product.subcategory || product.category}</p>
                      </div>
                      <div className="text-sm font-bold text-gray-900 ml-2">
                        ${product.price.toFixed(2)}
                      </div>
                    </div>
                  ))}
                  {/* View all results button */}
                  <div 
                    className="p-3 text-center text-sm font-medium text-blue-600 hover:bg-blue-50 cursor-pointer border-t border-gray-100 transition-colors"
                    onClick={() => {
                      setShowResults(false);
                      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                    }}
                  >
                    See all results for "{searchQuery}"
                  </div>
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-gray-500">No products found</div>
              )}
            </div>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-6 text-gray-700">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2"
              >
                <UserAvatar user={user} size="md" />
                <span className="font-medium">
                  {displayName}
                </span>
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50">
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                    My Profile
                  </button>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={loginWithGoogle}
              className="flex items-center space-x-1 hover:text-shopkart-light hover:bg-gray-50 px-2 py-1 rounded transition"
            >
              <UserCircle className="h-5 w-5" />
              <span className="font-medium">Login</span>
            </button>
          )}

          <button className="flex items-center space-x-1 hover:text-shopkart-light">
            <span>More</span>
            <MoreVertical className="h-4 w-4 text-gray-400" />
          </button>

          <Link to="/cart" className="flex items-center space-x-1 hover:text-shopkart-light relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="font-medium">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-bold rounded-full min-w-[17px] h-[17px] flex items-center justify-center px-0.5 leading-none">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>
        </div>

      </div>
    </header>
  );
}