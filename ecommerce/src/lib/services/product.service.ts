import {
  createProductOnApi,
  deleteProductOnApi,
  fetchProductById,
  fetchProducts,
  type FetchProductsParams,
  type ProductMutationInput,
  updateProductOnApi,
} from "@/lib/api";
import type { ProductPatchValues } from "@/lib/validations/product";
import type { Product, ProductsApiResponse } from "@/types/product";

export async function getProducts(
  params: FetchProductsParams = {}
): Promise<ProductsApiResponse> {
  return fetchProducts(params);
}

export async function getProductById(
  id: string,
  options?: { noStore?: boolean }
): Promise<Product | null> {
  return fetchProductById(id, options);
}

export async function createProduct(
  data: ProductMutationInput
): Promise<Product> {
  return createProductOnApi(data);
}

export async function updateProduct(
  id: string,
  data: ProductMutationInput
): Promise<Product | null> {
  return updateProductOnApi(id, data);
}

export async function patchProduct(
  id: string,
  partialData: ProductPatchValues
): Promise<Product | null> {
  const existing = await fetchProductById(id, { noStore: true });
  if (!existing) {
    return null;
  }

  const merged: ProductMutationInput = {
    name: partialData.name ?? existing.name,
    description: partialData.description ?? existing.description,
    price:
      partialData.price ??
      (typeof existing.price === "number" ? existing.price : 19.99),
    category: partialData.category ?? existing.category,
    stock: partialData.stock ?? existing.stock,
    image: partialData.image ?? existing.image ?? existing.images?.[0] ?? "",
  };

  return updateProductOnApi(id, merged);
}

export async function deleteProduct(id: string): Promise<boolean> {
  return deleteProductOnApi(id);
}
