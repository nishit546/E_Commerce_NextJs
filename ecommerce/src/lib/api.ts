import type {
  Product,
  ProductDetailApiResponse,
  ProductsApiResponse,
} from "@/types/product";

function getApiBaseUrl(): string {
  return process.env.API_BASE_URL || "http://localhost:4000";
}

export interface FetchProductsParams {
  category?: string;
  subCategory?: string;
  page?: number;
  limit?: number;
}

export async function fetchProducts({
  category,
  subCategory,
  page = 1,
  limit = 12,
}: FetchProductsParams = {}): Promise<ProductsApiResponse> {
  const params = new URLSearchParams();

  if (category) {
    params.set("category", category);
  }
  if (subCategory) {
    params.set("subCategory", subCategory);
  }
  params.set("page", String(page));
  params.set("limit", String(limit));

  const response = await fetch(
    `${getApiBaseUrl()}/products?${params.toString()}`,
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    throw new Error(`Failed to load products (status ${response.status})`);
  }

  return response.json();
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const response = await fetch(
    `${getApiBaseUrl()}/products/${encodeURIComponent(id)}`,
    { next: { revalidate: 60 } }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to load product details (status ${response.status})`);
  }

  const payload: ProductDetailApiResponse = await response.json();
  return payload.data;
}
