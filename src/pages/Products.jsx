import { useState, useEffect } from 'react';
import ProductGrid from '../components/ProductGrid';
import CTASection from '../components/CTASection';
import FeatureSection from '../components/FeatureSection';
import '../style.css';

import { fetchProducts as apiFetchProducts } from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="products-page">
      <header className="products-hero compact">
        <div>
          <span className="eyebrow">Business catalog</span>
          <h1>Carefully selected products for modern businesses</h1>
          <p>Explore our product collection with clear pricing, availability, and business-ready detail.</p>
        </div>
      </header>

      <FeatureSection />
      <ProductGrid products={products} />
      <CTASection />
    </div>
  );
}

export default Products;
