import PropTypes from 'prop-types';

/**
 * ProductGrid - Displays products in a responsive grid layout
 * @component
 */
function ProductGrid({ products = [] }) {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>No products available at this time.</p>
      </div>
    );
  }

  return (
    <section className="products-section">
      <div className="products-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <div className="card-header">
              <span className="product-badge">#{product.id}</span>
              <h2>{product.name}</h2>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-meta">
              <div>
                <span className="meta-label">Price</span>
                <strong>${Number(product.price).toFixed(2)}</strong>
              </div>
              <div>
                <span className="meta-label">Stock</span>
                <strong>{product.stockQuantity} units</strong>
              </div>
            </div>

            {product.stockQuantity <= 5 && (
              <div className="stock-warning">
                ⚠️ Low stock: Only {product.stockQuantity} units remaining
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

ProductGrid.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      stockQuantity: PropTypes.number.isRequired,
    })
  ),
};

export default ProductGrid;