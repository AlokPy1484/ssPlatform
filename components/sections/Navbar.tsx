'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaTimes, FaShoppingBag } from 'react-icons/fa';
import { useCart } from '@/lib/cart-context';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { useStickyNav } from '@/hooks/useStickyNav';

export function Navbar() {
  const isScrolled = useStickyNav(50);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { itemCount, setIsCartOpen } = useCart();

  return (
    <>
      <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
        <Link href="#" className="nav-logo">
          Sole <span>Sisters</span>
        </Link>
        
        <ul className="nav-links">
          <li><Link href="/products">Collection</Link></li>
          <li><Link href="/#comfort">Our Promise</Link></li>
          <li><Link href="/#philosophy">About Us</Link></li>
          <li><Link href="/#coming-soon">Coming Soon</Link></li>
        </ul>
        
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link href="/products" className="nav-cta">
            Shop Now
          </Link>
          
          <button className="nav-cart-btn" onClick={() => setIsCartOpen(true)}>
            <FaShoppingBag />
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </button>
        </div>
        
        <div 
          className="nav-hamburger" 
          id="hamburger" 
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <span></span><span></span><span></span>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} id="mobileMenu">
        <button 
          className="mobile-close" 
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <FaTimes />
        </button>
        <Link href="/products" onClick={() => setIsMobileMenuOpen(false)}>Collection</Link>
        <Link href="/#comfort" onClick={() => setIsMobileMenuOpen(false)}>Our Promise</Link>
        <Link href="/#philosophy" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
        <Link href="/#coming-soon" onClick={() => setIsMobileMenuOpen(false)}>Coming Soon</Link>
      </div>

      <CartDrawer />
    </>
  );
}
