import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import PageLoader from '../components/PageLoader';


// Helper to grab the same images as the Home page
const getImageUrl = (name: string) => {
  const lowerName = name.toLowerCase();
  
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

export default function ProductDetail() {
 
  const { id } = useParams<{ id: string }>();
  // Extract the ID from the start of the slug
  const productIdStr = id?.split('-')[0] || '';

  const { data: product, isLoading } = useQuery<any>({
    queryKey: ['product', productIdStr],
    queryFn: async () => {
      try {
        const cached = sessionStorage.getItem(`product_${productIdStr}`);
        if (cached) return JSON.parse(cached);
      } catch (e) {
        console.error('Failed to get cached product:', e);
      }

      try {
        const response = await api.get(`/api/Products/${productIdStr}`);
        if (response.data) return response.data;
      } catch (e) {
        // Fallback
      }

      throw new Error("Product not found");
    },
    enabled: !!productIdStr
  });

const imageSrc = product ? (product.image || getImageUrl(product.name)) : '';
const cleanDescription = product?.description
  ? product.description.split('View on Google Shopping:')[0].trim()
  : 'No description available.';

const [activeImage, setActiveImage] = useState('');
const [isFading, setIsFading] = useState(false);
const [activeTab, setActiveTab] = useState<'desc' | 'info' | 'reviews'>('reviews');
const [addedToCart, setAddedToCart] = useState(false);

const { addToCart, isLoading: cartLoading } = useCart();
const { user, loginWithGoogle } = useAuth();

const handleAddToCart = async () => {
  if (!user) {
    await loginWithGoogle();
    return;
  }
  await addToCart({
    productId: String(product?.id || productIdStr),
    productTitle: product?.name || '',
    productImage: imageSrc || '',
    productPrice: product?.price ?? 0,
    quantity: 1,
  });
  setAddedToCart(true);
  setTimeout(() => setAddedToCart(false), 2500);
};

useEffect(() => {
  if (imageSrc) {
    window.scrollTo(0, 0);
    setActiveImage(imageSrc);
  }
}, [imageSrc]);

  const handleImageChange = (newSrc: string) => {
    if (newSrc === activeImage) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveImage(newSrc);
      setIsFading(false);
    }, 200);
  };


  if (isLoading) {
    return <PageLoader message="Loading product…" />;
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-[1600px] mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
          <Link to="/" className="text-shopkart-light mt-4 inline-block hover:underline">Return to Home</Link>
        </div>
      </div>
    );
  }

  const thumbnails = [
    imageSrc,
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80',
    'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&q=80',
    'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=200&q=80'
  ];

  const rawStoreName = product?.description?.split('Sold by ')[1]?.split('.')[0] || 'Official Store';
  const storeName = rawStoreName.split('View on Google Shopping:')[0].trim();
  const domainName = storeName.toLowerCase().replace(/\s+/g, '') + '.com';
  const totalReviews = 230;
  const avgRating = product?.rating || 4.1;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="bg-white py-4 border-b">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-500">
          <Link to="/" className="hover:text-shopkart-light">Home</Link>
          <span className="mx-2">/</span>
          <span className="hover:text-shopkart-light cursor-pointer">Shop</span>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left: Images */}
          <div className="lg:w-1/2">
            {/* Main Image Container */}
            <div className="bg-transparent rounded-md p-6 flex justify-center items-center aspect-square mb-4 border border-gray-200">
              {activeImage ? (
                <img 
                  src={activeImage} 
                  alt={product.name} 
                  className={`w-full h-full object-contain drop-shadow-sm transition-opacity duration-200 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`} 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
              )}
            </div>
            
            {/* 5 Thumbnails */}
            <div className="grid grid-cols-5 gap-3">
              {thumbnails.map((thumb, idx) => (
                <div 
                  key={idx}
                  onClick={() => handleImageChange(thumb)}
                  className={`aspect-square bg-transparent rounded-md p-1 cursor-pointer flex justify-center items-center overflow-hidden transition ${activeImage === thumb ? 'border-2 border-[#10564F]' : 'border border-gray-200 hover:border-gray-400'}`}
                >
                  <img src={thumb} alt={`thumb ${idx+1}`} className="w-full h-full object-contain rounded-sm" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:w-1/2 flex flex-col">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            
            <p className="text-gray-500 mb-4">{cleanDescription}</p>
            
            {/* Reviews */}
            <div className="flex items-center mb-6">
              <div className="flex text-[#10564F] text-sm">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="text-gray-400 text-sm ml-2">(125)</span>
            </div>

            {/* Price */}
            <div className="flex items-end mb-4">
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              <span className="text-xl text-gray-400 line-through ml-3 mb-1">${(product.price * 1.2).toFixed(2)}</span>
            </div>

            {/* In Stock Badge */}
            <div className="mb-8">
              <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-bold px-3 py-1 rounded-md">
                In Stock
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={cartLoading}
                className={`flex-1 font-medium py-3 px-6 rounded-md transition duration-300 flex justify-center items-center space-x-2 ${
                  addedToCart
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-[#10564F] hover:bg-[#0c403a] text-white'
                } disabled:opacity-60`}
              >
                {cartLoading ? (
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block" />
                ) : addedToCart ? (
                  <>
                    <span>✓</span>
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <span>Add to Cart</span>
                )}
              </button>
              <button className="w-12 h-12 border border-green-600 rounded-md flex justify-center items-center text-green-600 hover:bg-green-50 transition">
                <span>♥</span>
              </button>
            </div>

            <hr className="border-gray-200 mb-6" />

            {/* Meta Actions */}
            <div className="flex space-x-6 text-sm text-gray-600 font-medium">
              <button className="flex items-center space-x-1 hover:text-gray-900">
                <span>⇄</span> <span>Compare color</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-gray-900">
                <span>?</span> <span>Ask a question</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-gray-900">
                <span>🚚</span> <span>Delivery & Return</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-gray-900">
                <span>↗</span> <span>Share</span>
              </button>
            </div>
            
            {/* Delivery Info Box */}
            <div className="mt-8 border border-gray-200 rounded-md overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex items-start space-x-3">
                <span className="text-[#F37A20] text-xl mt-1">🚚</span>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Free Delivery</h4>
                  <a href="#" className="text-xs text-gray-500 underline decoration-dashed">Enter your Postal code for Delivery Availability</a>
                </div>
              </div>
              <div className="p-4 flex items-start space-x-3">
                <span className="text-[#F37A20] text-xl mt-1">↩</span>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Return Delivery</h4>
                  <p className="text-xs text-gray-500">Free 30days Delivery Returns. <a href="#" className="underline">Details</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button 
              onClick={() => setActiveTab('reviews')}
              className={`py-4 px-6 md:px-12 text-sm font-medium transition duration-200 whitespace-nowrap ${
                activeTab === 'reviews' 
                  ? 'border-b-2 border-[#10564F] text-gray-900 bg-white font-bold' 
                  : 'text-gray-500 hover:text-gray-700 bg-gray-50/50'
              }`}
            >
              Reviews
            </button>
            <button 
              onClick={() => setActiveTab('desc')}
              className={`py-4 px-6 md:px-12 text-sm font-medium transition duration-200 whitespace-nowrap ${
                activeTab === 'desc' 
                  ? 'border-b-2 border-[#10564F] text-gray-900 bg-white font-bold' 
                  : 'text-gray-500 hover:text-gray-700 bg-gray-50/50'
              }`}
            >
              Description
            </button>
            <button 
              onClick={() => setActiveTab('info')}
              className={`py-4 px-6 md:px-12 text-sm font-medium transition duration-200 whitespace-nowrap ${
                activeTab === 'info' 
                  ? 'border-b-2 border-[#10564F] text-gray-900 bg-white font-bold' 
                  : 'text-gray-500 hover:text-gray-700 bg-gray-50/50'
              }`}
            >
              Additional Information
            </button>
          </div>
          
          <div className="py-8 text-gray-600 text-sm leading-relaxed space-y-4 max-w-4xl">
            {activeTab === 'desc' && (
              <div className="space-y-4">
                <p className="text-base text-gray-800 font-medium font-bold">Product Description</p>
                <p className="text-gray-600 font-semibold">{cleanDescription}</p>
                
                <div className="text-gray-500 text-sm mt-4 space-y-3 border-t pt-4">
                  <p>
                    Experience the perfect combination of style, performance, and reliability with this premium product. Crafted using high-quality materials and designed to fit seamlessly into your daily lifestyle, it offers exceptional value and durability.
                  </p>
                  <p>
                    Key features include an ergonomic build, user-friendly interface, and industry-leading performance. Perfect for both personal use or as a thoughtful gift for someone special.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'info' && (
              <div className="space-y-4">
                <p className="text-base text-gray-800 font-medium mb-2">Specifications & Additional Details</p>
                <table className="min-w-full divide-y divide-gray-200 border rounded-lg overflow-hidden shadow-sm">
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 bg-gray-50 w-1/3">Brand</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{product.subcategory || 'Generic'}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 bg-gray-50">Store Availability</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{product.description?.split('Sold by ')[1]?.split('.')[0] || 'Official Store'}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 bg-gray-50">Base Category</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{product.category || 'General Merchandise'}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 bg-gray-50">Product ID</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">{product.id}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-start md:space-x-8 pb-6 border-b">
                  {/* Left: Star breakdown */}
                  <div className="flex-1 space-y-2 max-w-md">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">User reviews</h3>
                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                      <span className="w-3">5</span>
                      <div className="flex-grow bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#F4B400] h-full rounded-full" style={{ width: '62%' }}></div>
                      </div>
                      <span className="w-20 text-right text-gray-500">143 reviews</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                      <span className="w-3">4</span>
                      <div className="flex-grow bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#F4B400] h-full rounded-full" style={{ width: '13%' }}></div>
                      </div>
                      <span className="w-20 text-right text-gray-500">30 reviews</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                      <span className="w-3">3</span>
                      <div className="flex-grow bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#F4B400] h-full rounded-full" style={{ width: '8%' }}></div>
                      </div>
                      <span className="w-20 text-right text-gray-500">19 reviews</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                      <span className="w-3">2</span>
                      <div className="flex-grow bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#F4B400] h-full rounded-full" style={{ width: '6%' }}></div>
                      </div>
                      <span className="w-20 text-right text-gray-500">14 reviews</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                      <span className="w-3">1</span>
                      <div className="flex-grow bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#F4B400] h-full rounded-full" style={{ width: '11%' }}></div>
                      </div>
                      <span className="w-20 text-right text-gray-500">24 reviews</span>
                    </div>
                  </div>

                  {/* Right: Big rating score */}
                  <div className="flex flex-col items-center justify-center pt-6 md:pt-0 md:pl-8 md:border-l border-gray-200 w-36">
                    <span className="text-6xl font-semibold text-gray-900 tracking-tighter">{avgRating}</span>
                    <div className="flex text-[#F4B400] text-sm mt-2">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                    <span className="text-xs text-gray-500 mt-1 font-medium">{totalReviews} reviews</span>
                  </div>
                </div>

                {/* Filters */}
                <div className="flex space-x-3 py-2 border-b border-gray-100">
                  <button className="flex items-center space-x-2 bg-[#E8F0FE] hover:bg-blue-100 text-[#1967D2] px-4 py-2 rounded-full text-xs font-semibold transition">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>All reviews</span>
                    <span className="text-[10px]">▼</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-[#E8F0FE] hover:bg-blue-100 text-[#1967D2] px-4 py-2 rounded-full text-xs font-semibold transition">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Most relevant</span>
                    <span className="text-[10px]">▼</span>
                  </button>
                </div>

                {/* Reviews List */}
                <div className="space-y-6 pt-4">
                  {/* Review 1 */}
                  <div className="space-y-2 pb-6 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#3F51B5] text-white flex items-center justify-center font-bold text-lg uppercase shadow-sm">
                        {storeName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">{domainName} Shopper</h4>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>4</span>
                          <div className="flex text-[#F4B400]">
                            <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-gray-200">★</span>
                          </div>
                          <span>•</span>
                          <span>11 months ago</span>
                        </div>
                      </div>
                    </div>
                    <div className="pl-0 md:pl-12 space-y-1">
                      <h5 className="text-sm font-bold text-gray-900">Beautiful</h5>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        This product is beautiful! Material is very premium and high quality. Colors are exactly as pictured. Highly recommended! I ... <span className="text-[#10564F] cursor-pointer hover:underline font-semibold">More ▼</span>
                      </p>
                      <p className="text-[11px] text-gray-400 font-medium">Reviewed on {domainName}</p>
                    </div>
                  </div>

                  {/* Review 2 */}
                  <div className="space-y-2 pb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#3F51B5] text-white flex items-center justify-center font-bold text-lg uppercase shadow-sm">
                        {storeName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">{domainName} Shopper</h4>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>5</span>
                          <div className="flex text-[#F4B400]">
                            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                          </div>
                          <span>•</span>
                          <span>a year ago</span>
                        </div>
                      </div>
                    </div>
                    <div className="pl-0 md:pl-12 space-y-1">
                      <h5 className="text-sm font-bold text-gray-900">Giving Soft Life</h5>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Absolutely a whole vibe! The design is extremely good and has great details that make it look high-end. So glad I purchased this. <span className="text-[#10564F] cursor-pointer hover:underline font-semibold">More ▼</span>
                      </p>
                      <p className="text-[11px] text-gray-400 font-medium">Reviewed on {domainName}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
