import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/services/product.service";

export const revalidate = 60;

export default async function MobileCategoryPage() {
  const { data: products } = await getProducts({
    category: "Electronics",
    subCategory: "mobile",
    limit: 6,
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link href="/categories" className="hover:text-blue-600">
            Categories
          </Link>
          <span>/</span>
          <Link href="/categories/electronics" className="hover:text-blue-600">
            Electronics
          </Link>
          <span>/</span>
          <span className="font-medium text-gray-900">Mobile</span>
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Mobile Devices
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-gray-600">
              Explore smartphones, protective grips, and fast-charging
              accessories.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products?category=electronics&subCategory=mobile"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Filter in Catalog
            </Link>
            <Link
              href="/categories/electronics"
              className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Back to Electronics
            </Link>
          </div>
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
                  {product.brand}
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
                  {typeof product.price === "number"
                    ? `$${product.price.toFixed(2)}`
                    : "Available"}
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
