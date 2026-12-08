import Image from "next/image";
import Link from "next/link";
import { fetchProducts } from "@/lib/api";

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string | string[];
    subCategory?: string | string[];
    page?: string | string[];
    limit?: string | string[];
  }>;
}

function normalizeParam(value: string | string[] | undefined): string | undefined {
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }
  if (Array.isArray(value) && value.length > 0 && value[0]) {
    return value[0].trim();
  }
  return undefined;
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

function buildPageHref(
  pageNumber: number,
  category?: string,
  subCategory?: string
): string {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (subCategory) params.set("subCategory", subCategory);
  params.set("page", String(pageNumber));
  return `/products?${params.toString()}`;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const resolvedParams = await searchParams;
  const category = normalizeParam(resolvedParams.category);
  const subCategory = normalizeParam(resolvedParams.subCategory);
  const rawPage = normalizeParam(resolvedParams.page);
  const rawLimit = normalizeParam(resolvedParams.limit);

  const page = rawPage ? Number.parseInt(rawPage, 10) || 1 : 1;
  const limit = rawLimit ? Number.parseInt(rawLimit, 10) || 12 : 12;

  const { data: productList, pagination } = await fetchProducts({
    category,
    subCategory,
    page,
    limit,
  });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
            Store Catalog · Express API
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Products
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Showing {productList.length} of {pagination.totalProducts} products
            {category ? ` in "${category}"` : ""}
            {subCategory ? ` / "${subCategory}"` : ""}.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/products"
            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            All Products
          </Link>
          <Link
            href="/products?category=electronics"
            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Electronics
          </Link>
          <Link
            href="/products?category=electronics&subCategory=mobile"
            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Electronics / Mobile
          </Link>
        </div>
      </div>

      {/* Product Grid */}
      {productList.length === 0 ? (
        <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-base font-semibold text-slate-900">
            No products matched your filters
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing the active category or subcategory filter.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Reset Filters
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productList.map((product) => {
            const imageSrc =
              product.image || product.images?.[0] || "/images/logo.png";

            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden rounded-lg bg-slate-100">
                    <Image
                      src={imageSrc}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-teal-700">
                    {product.brand} · {product.category}
                  </p>
                  <h2 className="mt-1 line-clamp-1 text-base font-semibold text-slate-900">
                    {product.name}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                  <span className="font-semibold text-slate-900">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xs text-slate-500">
                    ★ {Number(product.rating).toFixed(1)} · Stock: {product.stock}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 0 && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <p className="text-sm text-slate-600">
            Page{" "}
            <span className="font-semibold text-slate-900">
              {pagination.currentPage}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-900">
              {pagination.totalPages}
            </span>{" "}
            ({pagination.totalProducts} total)
          </p>

          <div className="flex items-center gap-2">
            {pagination.hasPreviousPage ? (
              <Link
                href={buildPageHref(
                  pagination.currentPage - 1,
                  category,
                  subCategory
                )}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Previous
              </Link>
            ) : (
              <span className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-400">
                Previous
              </span>
            )}

            {pagination.hasNextPage ? (
              <Link
                href={buildPageHref(
                  pagination.currentPage + 1,
                  category,
                  subCategory
                )}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Next
              </Link>
            ) : (
              <span className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-400">
                Next
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
