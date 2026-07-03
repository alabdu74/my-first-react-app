import './components.css';

export default function ProductCard({ product }) {
  return (
    <article className="card product-card-compact">
      <div className="card-media">
        {product.image ? (
          <img src={product.image} alt={product.name} style={{width:'100%',height:'88px',objectFit:'cover',borderRadius:12}} />
        ) : (
          <div className="image-placeholder">Image</div>
        )}
      </div>

      <div className="card-body">
        <div className="card-top">
          <h3 className="card-title">{product.name}</h3>
          <span className="card-badge">#{product.id}</span>
        </div>

        <p className="card-desc">{product.description}</p>

        <div className="card-meta">
          <div className="meta-item">
            <div className="meta-label">Price</div>
            <div className="meta-value">${product.price?.toFixed(2) || 'N/A'}</div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Stock</div>
            <div className="meta-value">{product.stockQuantity}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
