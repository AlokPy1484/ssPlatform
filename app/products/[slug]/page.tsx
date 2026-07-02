'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, Product } from '@/lib/data';
import { useCart } from '@/lib/cart-context';
import { useToast } from '@/components/ui/ToastProvider';
import { FaPlus, FaMinus } from 'react-icons/fa';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { ProductCard } from '@/components/sections/ProductCard';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  const product = products.find(p => p.slug === slug) || {
    id: 'dummy-product',
    slug: slug,
    name: 'Dummy Product',
    displayName: 'The Dummy Product',
    price: 2999,
    image: '/images/product-1.jpg',
    alt: 'Dummy Product',
    rating: 5,
    description: 'This is a generic dummy product page. The requested product was not found in the catalog, so we are displaying this placeholder.',
    cardDescription: 'This is a generic dummy product.',
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
  } as Product;

  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem, setIsCartOpen } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product.id, selectedSize, quantity);
    showToast(`✓ ${product.displayName} (Size ${selectedSize}) added to cart`);
    setIsCartOpen(true);
  };

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="pdp-page" style={{ paddingTop: '6rem', backgroundColor: 'var(--white)' }}>
        <div style={{ padding: '2rem 5%', maxWidth: '1200px', margin: '0 auto' }}>
          <Link href="/products" style={{ color: 'var(--text-mid)', textDecoration: 'none', display: 'inline-block', marginBottom: '2rem', fontSize: '0.9rem' }}>
            &larr; Back to Collection
          </Link>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
            <div className="pdp-image">
              <Image 
                src={product.image} 
                alt={product.alt} 
                width={600} 
                height={750} 
                style={{ width: '100%', height: 'auto', objectFit: 'cover', borderRadius: '4px' }} 
              />
            </div>

            <div className="pdp-details" style={{ alignSelf: 'start' }}>
              {product.badge && (
                <div style={{ display: 'inline-block', padding: '0.3rem 0.8rem', backgroundColor: 'var(--champagne)', color: 'var(--green)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', borderRadius: '2px' }}>
                  {product.badge}
                </div>
              )}
              <h1 className="serif-heading" style={{ fontSize: '3rem', marginBottom: '1rem' }}>{product.displayName}</h1>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.5rem', color: 'var(--green)', fontWeight: 500 }}>
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <div className="stars" style={{ color: 'var(--gold)' }}>
                  {'★'.repeat(product.rating)}
                  {'☆'.repeat(5 - product.rating)}
                </div>
              </div>

              <p style={{ color: 'var(--text-mid)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                {product.description}
              </p>

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-mid)', marginBottom: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Select Size (EU)
                </div>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        width: '3rem', height: '3rem',
                        border: `1px solid ${selectedSize === size ? 'var(--green)' : 'var(--champagne)'}`,
                        backgroundColor: selectedSize === size ? 'var(--green)' : 'transparent',
                        color: selectedSize === size ? 'var(--white)' : 'var(--text-dark)',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        borderRadius: '2px'
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--champagne)', borderRadius: '2px' }}>
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{ padding: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-mid)' }}
                  >
                    <FaMinus />
                  </button>
                  <span style={{ minWidth: '2rem', textAlign: 'center', fontSize: '1.1rem' }}>{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    style={{ padding: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-mid)' }}
                  >
                    <FaPlus />
                  </button>
                </div>

                <button 
                  className="btn-primary" 
                  style={{ flex: 1, padding: '1.2rem', opacity: selectedSize ? 1 : 0.5, cursor: selectedSize ? 'pointer' : 'not-allowed' }}
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                >
                  {selectedSize ? `Add to Cart — ₹${(product.price * quantity).toLocaleString('en-IN')}` : 'Select a Size'}
                </button>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-mid)', letterSpacing: '0.05em' }}>
                Free shipping on orders above ₹1,999.
              </p>
            </div>
          </div>
        </div>

        <section style={{ backgroundColor: 'var(--bg)', padding: '4rem 5%' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 className="serif-heading" style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>You May Also Like</h2>
            <div className="collection-grid">
              {relatedProducts.map(rp => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
