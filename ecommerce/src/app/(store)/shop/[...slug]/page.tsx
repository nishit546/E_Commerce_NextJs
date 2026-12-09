import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import { getProducts } from "@/lib/services/product.service";

interface ShopPageProps {
  params: Promise<{
    slug: string[];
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

export default async function ShopCollectionPage({ params }: ShopPageProps) {
  const { slug } = await params;
  const category = slug[0] ? mapSlugToCategory(slug[0]) : undefined;
  const subCategory = slug[1] ? slug[1].toLowerCase() : undefined;

  let { data: products } = await getProducts({
    category,
    subCategory,
    limit: 12,
  });

  // Fallback to category-level products if a specific subcategory has no items yet
  if (products.length === 0 && subCategory) {
    const categoryResult = await getProducts({ category, limit: 12 });
    products = categoryResult.data;
  }

  const pageTitle = formatSegmentLabel(slug[slug.length - 1] || "Shop");

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-gray-500"
        >
          <Link href="/products" className="hover:text-blue-600">
            Shop
          </Link>
          {slug.map((segment, index) => {
            const href = `/shop/${slug.slice(0, index + 1).join("/")}`;
            const isLast = index === slug.length - 1;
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
              Explore our {pageTitle.toLowerCase()} collection ({products.length}{" "}
              {products.length === 1 ? "item" : "items"}).
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            View All Products
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-10 text-center">
            <p className="text-base font-semibold text-gray-900">
              No products in {pageTitle} yet
            </p>
            <p className="mt-1 text-sm text-gray-600">
              Browse our full catalog or check back soon for new arrivals.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
