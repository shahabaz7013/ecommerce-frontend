import { useState } from 'react';
import { ShoppingCart, Check, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import type { Product } from '../services/productService';

interface Props {
  product: Product;
  className?: string;
}

export default function AddToCartButton({ product, className = '' }: Props) {
  const { addToCart } = useCart();
  const { user, loginWithGoogle } = useAuth();
  const [state, setState] = useState<'idle' | 'loading' | 'added'>('idle');

  const handleClick = async (e: React.MouseEvent) => {
    // CRITICAL: stop the click bubbling up to any parent <Link>
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      // Not logged in — open Google login popup directly
      await loginWithGoogle();
      return;
    }

    setState('loading');
    try {
      await addToCart({
        productId: String(product.id),
        productTitle: product.name,
        productImage: product.image || '',
        productPrice: product.price,
        quantity: 1,
      });
      setState('added');
      setTimeout(() => setState('idle'), 2500);
    } catch {
      setState('idle');
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={state === 'loading'}
      className={`w-full font-medium py-2.5 px-4 rounded-md transition duration-300 flex justify-center items-center space-x-2 disabled:opacity-60 ${
        state === 'added'
          ? 'bg-green-600 hover:bg-green-700 text-white'
          : 'bg-[#10564F] hover:bg-[#0c403a] text-white'
      } ${className}`}
    >
      {state === 'loading' ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : state === 'added' ? (
        <>
          <Check className="h-4 w-4" />
          <span>Added!</span>
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" />
          <span>Add to Cart</span>
        </>
      )}
    </button>
  );
}
