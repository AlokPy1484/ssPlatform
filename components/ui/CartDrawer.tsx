'use client';

import { useCart } from '@/lib/cart-context';
import { products } from '@/lib/data';
import { FaTimes, FaPlus, FaMinus } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/components/ui/ToastProvider';
import { AnimatePresence, motion } from 'framer-motion';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeItem, subtotal } = useCart();
  const { showToast } = useToast();

  const handleCheckout = () => {
    showToast('Checkout coming soon');
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div 
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'circOut' }}
          >
            <div className="cart-header">
              <h2 className="serif-heading">Your Bag</h2>
              <button className="cart-close" onClick={() => setIsCartOpen(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="cart-body">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <p>Your bag is currently empty.</p>
                  <Link href="/products" className="btn-primary" onClick={() => setIsCartOpen(false)}>
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <div className="cart-items">
                  {items.map((item) => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return null;

                    return (
                      <div key={`${item.productId}-${item.size}`} className="cart-item">
                        <div className="cart-item-img">
                          <Image 
                            src={product.image} 
                            alt={product.alt} 
                            width={80} 
                            height={100} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          />
                        </div>
                        <div className="cart-item-details">
                          <div className="cart-item-top">
                            <div>
                              <h4>{product.name}</h4>
                              <p className="cart-item-size">Size: {item.size}</p>
                            </div>
                            <button 
                              className="cart-item-remove"
                              onClick={() => removeItem(item.productId, item.size)}
                            >
                              <FaTimes />
                            </button>
                          </div>
                          <div className="cart-item-bottom">
                            <div className="cart-qty-controls">
                              <button onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}>
                                <FaMinus />
                              </button>
                              <span>{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}>
                                <FaPlus />
                              </button>
                            </div>
                            <div className="cart-item-price">
                              ₹{(product.price * item.quantity).toLocaleString('en-IN')}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-footer">
                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <p className="cart-shipping-note">Shipping & taxes calculated at checkout.</p>
                <button className="btn-primary cart-checkout-btn" onClick={handleCheckout}>
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
