import { products } from '@/lib/data';
import { ProductCard } from '@/components/sections/ProductCard';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="catalog-page">
        <section className="catalog-header" style={{ paddingTop: '8rem', paddingBottom: '4rem', textAlign: 'center', backgroundColor: 'var(--bg)' }}>
          <div className="section-label">Season Drop</div>
          <h1 className="serif-heading" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>The Collection</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-mid)' }}>
            Six foundational silhouettes designed to carry you effortlessly through every commitment in your calendar. 
            Crafted for style, engineered for comfort.
          </p>
        </section>

        <section className="catalog-grid" style={{ padding: '4rem 5%', backgroundColor: 'var(--white)' }}>
          <div className="collection-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
