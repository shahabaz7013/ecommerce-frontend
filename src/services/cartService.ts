import api from './api';

export interface CartItem {
  productId: string | number;
  productTitle: string;
  productImage: string;
  productPrice: number;
  quantity: number;
}

export interface CartResponse {
  items: CartItem[];
  total: number;
}

export interface AddCartPayload {
  productId: string | number;
  productTitle: string;
  productImage: string;
  productPrice: number;
  quantity: number;
}

// POST /api/Cart/add
export const addToCart = async (payload: AddCartPayload): Promise<void> => {
  await api.post('/api/Cart/add', {
    ...payload,
    productId: String(payload.productId),
  });
};

// GET /api/Cart
export const getCart = async (): Promise<CartResponse> => {
  const { data } = await api.get<CartResponse | CartItem[]>('/api/Cart');
  // Handle both { items: [...], total: N } and plain array responses
  if (Array.isArray(data)) {
    const items = data as CartItem[];
    const total = items.reduce((sum, i) => sum + i.productPrice * i.quantity, 0);
    return { items, total };
  }
  return data as CartResponse;
};

// PUT /api/Cart/update-quantity
export const updateCartQuantity = async (
  productId: string | number,
  quantity: number
): Promise<void> => {
  await api.put('/api/Cart/update-quantity', { productId: String(productId), quantity });
};

// DELETE /api/Cart/remove/{productId}
export const removeFromCart = async (productId: string | number): Promise<void> => {
  await api.delete(`/api/Cart/remove/${String(productId)}`);
};

// DELETE /api/Cart/clear
export const clearCart = async (): Promise<void> => {
  await api.delete('/api/Cart/clear');
};

// GET /api/Cart/count
export const getCartCount = async (): Promise<number> => {
  const { data } = await api.get<number | { count: number }>('/api/Cart/count');
  // Handle both plain number and { count: N } response shapes
  if (typeof data === 'object' && data !== null && 'count' in data) {
    return (data as { count: number }).count;
  }
  return typeof data === 'number' ? data : 0;
};
