'use client';

import { products } from '@/lib/data';
import { ProductCard } from './ProductCard';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

export function CollectionSection() {
  return (
    <section id="collection">
      <div className="section-header">
        <RevealOnScroll>
          <div className="section-label">Season Drop</div>
          <h2 className="serif-heading">The Collection</h2>
          <p>
            Six foundational silhouettes designed to carry you effortlessly through every commitment in your calendar. 
            Crafted for style, engineered for comfort.
          </p>
        </RevealOnScroll>
      </div>

      <div className="collection-grid">
        {products.map((product, i) => (
          <RevealOnScroll key={product.id} delay={i * 0.1}>
            <ProductCard product={product} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
