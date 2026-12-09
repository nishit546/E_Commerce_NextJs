import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import { getProducts } from "@/lib/services/product.service";

export const dynamic = "force-dynamic";

const departments = [
  {
    name: "Electronics",
    description: "Headphones, mobile gear, and studio tech",
    href: "/products?category=electronics",
  },
  {
    name: "Clothing",
    description: "Everyday cotton layers and outerwear",
    href: "/products?category=clothing",
  },
  {
    name: "Accessories",
    description: "Leather bags, sleeves, and daily carry",
    href: "/products?category=accessories",
  },
  {
    name: "Home",
    description: "Ceramics, textiles, and living room pieces",
    href: "/products?category=home",
  },
];

export default async function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  const { data: catalogProducts } = await getProducts({ limit: 6 });

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Everyday Essentials
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              {storeName}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg">
              Thoughtfully designed electronics, apparel, and home goods crafted
              for reliable everyday use.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Shop Collection
              </Link>
              <Link
                href="/categories"
                className="rounded-md border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Browse Categories
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
            <Image
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&h=700&fit=crop&auto=format&q=80"
              alt="Curated electronics and everyday essentials"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Shop by Department */}
      <section className="mx-auto max-w-6xl px-6 pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Shop by Department
          </h2>
          <Link
            href="/categories"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            All departments &rarr;
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((dept) => (
            <Link
              key={dept.name}
              href={dept.href}
              className="rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/30"
            >
              <h3 className="text-base font-semibold text-gray-900">
                {dept.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">
                {dept.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals (Live from MongoDB) */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              New Arrivals
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Latest additions from our store catalog.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            View all products &rarr;
          </Link>
        </div>

        {catalogProducts.length === 0 ? (
          <div className="mt-6 rounded-lg border border-gray-200 bg-white p-8 text-center">
            <p className="text-sm text-gray-600">
              No products available right now.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {catalogProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Brand Promise Strip */}
      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Built for everyday reliability
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-600">
              Every product in our store is chosen for practical design, honest
              materials, and dependable performance. Backed by straightforward
              shipping and responsive customer support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Our Story
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Contact Support
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-[#F7F7F8] p-4">
              <p className="text-sm font-semibold text-gray-900">Free Shipping</p>
              <p className="mt-1 text-xs text-gray-600">
                On all orders over $75.
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-[#F7F7F8] p-4">
              <p className="text-sm font-semibold text-gray-900">30-Day Returns</p>
              <p className="mt-1 text-xs text-gray-600">
                Simple, no-hassle exchanges.
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-[#F7F7F8] p-4">
              <p className="text-sm font-semibold text-gray-900">Verified Stock</p>
              <p className="mt-1 text-xs text-gray-600">
                Live inventory tracking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
