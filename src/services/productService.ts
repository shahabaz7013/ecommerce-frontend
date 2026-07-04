import api from './api';

export interface Product {
  id: number | string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  subcategory: string;
  rating?: number;
  reviewsCount?: number;
  inStockCount?: number;
}

export interface SerpProduct {
  productId: string;
  title: string;
  imageUrl: string;
  price: number;
  rating: number;
  brand: string;
  storeName: string;
  productUrl: string;
  thumbnailUrl: string;
}

export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  try {
    const { data } = await api.get<SerpProduct[]>(`/api/Products/category/${encodeURIComponent(category)}`);
    if (data && Array.isArray(data)) {
      return data.map((item) => {
        const product: Product = {
          id: item.productId,
          name: item.title,
          description: item.storeName ? `Sold by ${item.storeName}. View on Google Shopping: ${item.productUrl}` : 'No description available.',
          price: item.price,
          image: item.imageUrl || item.thumbnailUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
          category: category,
          subcategory: item.brand || item.storeName || category,
          rating: item.rating || 4.0,
          reviewsCount: item.rating ? Math.floor(item.rating * 12) + 5 : 15,
          inStockCount: 20
        };
        // Store in sessionStorage so ProductDetail page can read it
        try {
          sessionStorage.setItem(`product_${item.productId}`, JSON.stringify(product));
        } catch (e) {
          console.error('Failed to save product to sessionStorage:', e);
        }
        return product;
      });
    }
  } catch (error) {
    console.error(`Error fetching products for category ${category}:`, error);
  }
  return [];
};

export const searchProducts = async (query: string): Promise<Product[]> => {
  try {
    const { data } = await api.get<SerpProduct[]>(`/api/Products/search/${encodeURIComponent(query)}`);
    if (data && Array.isArray(data)) {
      return data.map((item) => {
        const product: Product = {
          id: item.productId,
          name: item.title,
          description: item.storeName ? `Sold by ${item.storeName}. View on Google Shopping: ${item.productUrl}` : 'No description available.',
          price: item.price,
          image: item.imageUrl || item.thumbnailUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
          category: 'Search Results',
          subcategory: item.brand || item.storeName || 'Search Results',
          rating: item.rating || 4.0,
          reviewsCount: item.rating ? Math.floor(item.rating * 12) + 5 : 15,
          inStockCount: 20
        };
        // Store in sessionStorage so ProductDetail page can read it
        try {
          sessionStorage.setItem(`product_${item.productId}`, JSON.stringify(product));
        } catch (e) {
          console.error('Failed to save product to sessionStorage:', e);
        }
        return product;
      });
    }
  } catch (error) {
    console.error(`Error searching products for query ${query}:`, error);
  }
  return [];
};
