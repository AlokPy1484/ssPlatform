'use client';

import { Product } from '@/lib/data';
import { useToast } from '@/components/ui/ToastProvider';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { showToast } = useToast();
  const { addItem, setIsCartOpen } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id, 38, 1);
    showToast(`✓ ${product.displayName} added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    showToast('♡ Saved to wishlist');
  };

  return (
    <div className="product-card">
      <Link href={`/products/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="product-img-wrap">
          <Image 
            src={product.image} 
            alt={product.alt} 
            width={400} 
            height={500} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          {product.badge && (
            <div className={`product-badge ${product.badge === 'New Arrival' ? 'coming-badge' : ''}`}>
              {product.badge}
            </div>
          )}
        </div>
        <div className="product-info">
          <div className="product-meta">
            <h3>{product.displayName}</h3>
            <div className="stars">
              {'★'.repeat(product.rating)}
              {'☆'.repeat(5 - product.rating)}
            </div>
          </div>
          <div className="product-price">₹{product.price.toLocaleString('en-IN')}</div>
          <p className="product-desc">{product.cardDescription}</p>
          <div className="product-actions">
            <button className="btn-cart" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="btn-wish" onClick={handleWishlist}>
              <FaRegHeart />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}
