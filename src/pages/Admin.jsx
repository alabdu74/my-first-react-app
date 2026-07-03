import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8081/api/products';

function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stockQuantity: '',
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Failed to load products (${response.status})`);
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const setEditProduct = (product) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      stockQuantity: product.stockQuantity,
    });
  };

  const resetForm = () => {
    setSelectedProduct(null);
    setFormData({ name: '', description: '', price: '', stockQuantity: '' });
    setError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      stockQuantity: Number(formData.stockQuantity),
    };

    try {
      const url = selectedProduct ? `${API_URL}/${selectedProduct.id}` : API_URL;
      const method = selectedProduct ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || 'Unable to save product');
      }

      await fetchProducts();
      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product permanently?')) return;
    setSaving(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not delete product');
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-hero">
        <div>
          <span className="eyebrow">Admin access</span>
          <h1>Inventory management for staff</h1>
          <p>
            Use the dashboard to keep product listings up to date. This section is meant for internal business users only.
          </p>
        </div>
      </header>

      <div className="admin-grid">
        <section className="admin-panel">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <h2 style={{margin:0}}>{selectedProduct ? 'Edit product' : 'Add new product'}</h2>
            <div>
              <button className="secondary-button" onClick={() => { localStorage.removeItem('isAdmin'); window.location.href='/' }}>Logout</button>
            </div>
          </div>
          <form className="admin-form" onSubmit={handleSubmit}>
            <label>
              Product name
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Example: Business Laptop"
                required
              />
            </label>

            <label>
              Description
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe the product benefits"
                rows="4"
                required
              />
            </label>

            <div className="form-row">
              <label>
                Price
                <input
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="999.99"
                  required
                />
              </label>

              <label>
                Stock quantity
                <input
                  name="stockQuantity"
                  type="number"
                  min="0"
                  value={formData.stockQuantity}
                  onChange={handleInputChange}
                  placeholder="10"
                  required
                />
              </label>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-actions">
              <button type="submit" className="primary-button" disabled={saving}>
                {saving ? 'Saving...' : selectedProduct ? 'Update product' : 'Create product'}
              </button>
              {selectedProduct && (
                <button type="button" className="secondary-button" onClick={resetForm} disabled={saving}>
                  Cancel edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="admin-list">
          <div className="list-header">
            <h2>Catalog overview</h2>
            <p>Use the action buttons to keep stock and pricing current.</p>
          </div>

          {loading ? (
            <div className="loading">Loading inventory...</div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : (
            <div className="admin-product-list">
              {products.map((product) => (
                <div className="admin-product-card" key={product.id}>
                  <div>
                    <span className="product-badge">#{product.id}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>

                  <div className="admin-meta-row">
                    <span>Price: <strong>${product.price?.toFixed(2)}</strong></span>
                    <span>Stock: <strong>{product.stockQuantity}</strong></span>
                  </div>

                  <div className="admin-actions">
                    <button type="button" className="secondary-button" onClick={() => setEditProduct(product)}>
                      Edit
                    </button>
                    <button type="button" className="danger-button" onClick={() => handleDelete(product.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Admin;
