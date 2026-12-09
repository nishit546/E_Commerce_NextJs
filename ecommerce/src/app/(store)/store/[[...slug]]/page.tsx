import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/services/product.service";

interface StorePageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

function formatSegmentLabel(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function mapSlugToCategory(segment: string): string {
  const lower = segment.toLowerCase();
  if (lower === "home-living" || lower === "home") return "Home";
  return formatSegmentLabel(lower);
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

export default async function StoreCollectionPage({ params }: StorePageProps) {
  const { slug } = await params;
  const segments = slug ?? [];
  const category = segments[0] ? mapSlugToCategory(segments[0]) : undefined;
  const subCategory = segments[1] ? segments[1].toLowerCase() : undefined;

  let { data: products } = await getProducts({
    category,
    subCategory,
    limit: 12,
  });

  if (products.length === 0 && subCategory) {
    const categoryResult = await getProducts({ category, limit: 12 });
    products = categoryResult.data;
  }

  const pageTitle =
    segments.length === 0
      ? "Storefront"
      : formatSegmentLabel(segments[segments.length - 1]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-gray-500"
        >
          <Link href="/store" className="hover:text-blue-600">
            Store
          </Link>
          {segments.map((segment, index) => {
            const href = `/store/${segments.slice(0, index + 1).join("/")}`;
            const isLast = index === segments.length - 1;
            return (
              <span key={href} className="flex items-center gap-2">
                <span>/</span>
                {isLast ? (
                  <span className="font-medium text-gray-900">
                    {formatSegmentLabel(segment)}
                  </span>
                ) : (
                  <Link href={href} className="hover:text-blue-600">
                    {formatSegmentLabel(segment)}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {pageTitle}
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              {segments.length === 0
                ? "Browse featured products from across our store."
                : `Showing items in ${pageTitle} (${products.length}).`}
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            All Products
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={product.image || "/images/logo.png"}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-4 inline-block rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                  {product.brand} · {product.category}
                </span>
                <h2 className="mt-2 line-clamp-1 text-base font-semibold text-gray-900">
                  {product.name}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-600">
                  {product.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
                <span className="font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                  ★ {Number(product.rating).toFixed(1)} · {product.stock} left
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
