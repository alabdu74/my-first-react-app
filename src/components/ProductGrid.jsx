import ProductCard from './ProductCard';
import './components.css';

export default function ProductGrid({ products }) {
  return (
    <section className="products-grid-compact">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}
