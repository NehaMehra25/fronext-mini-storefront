
const BASE_URL = "https://api.fronextgroup.com/api/v1";

// Get all products
export async function getProducts(page = 1, limit = 10) {
  const response = await fetch(
    `${BASE_URL}/products?page=${page}&limit=${limit}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Something went wrong");
  }

  return result.data.list;
}

// Search products
export async function searchProducts(query, page = 1, limit = 10) {
  const response = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
  );

  if (!response.ok) {
    throw new Error("Failed to search products");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Something went wrong");
  }

  return result.data.list;
}

// Get single product by slug
export async function getProductBySlug(slug) {
  const response = await fetch(
    `${BASE_URL}/products/slug/${encodeURIComponent(slug)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product details");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Something went wrong");
  }

  return result.data;
}
