const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081/api/products';

// Helper for consistent error handling
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    const error = new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
};

export async function fetchProducts() {
  try {
    const response = await fetch(`${API_URL}/products`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  } catch (error) {
    console.error('Error fetching products:', error);
    throw new Error(`Failed to load products: ${error.message}`);
  }
}

export async function createProduct(payload) {
  try {
    // Validate payload
    if (!payload.name || !payload.description || payload.price === undefined || payload.stockQuantity === undefined) {
      throw new Error('Missing required fields: name, description, price, stockQuantity');
    }

    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  } catch (error) {
    console.error('Error creating product:', error);
    throw new Error(`Failed to create product: ${error.message}`);
  }
}

export async function updateProduct(id, payload) {
  try {
    if (!id) throw new Error('Product ID is required');
    if (!payload.name || !payload.description || payload.price === undefined || payload.stockQuantity === undefined) {
      throw new Error('Missing required fields: name, description, price, stockQuantity');
    }

    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  } catch (error) {
    console.error('Error updating product:', error);
    throw new Error(`Failed to update product: ${error.message}`);
  }
}

export async function deleteProduct(id) {
  try {
    if (!id) throw new Error('Product ID is required');

    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    await handleResponse(response);
    return true;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw new Error(`Failed to delete product: ${error.message}`);
  }
}

// Health check to verify API connection
export async function checkApiHealth() {
  try {
    const response = await fetch(`${API_URL.replace('/products', '')}/health`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    return response.ok;
  } catch {
    return false;
  }
}