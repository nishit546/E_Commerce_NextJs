import Link from "next/link";
import Navbar from "@/components/Navbar";

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string | string[];
    page?: string | string[];
    sort?: string | string[];
  }>;
}

function normalizeParam(value: string | string[] | undefined): string | null {
  if (typeof value === "string" && value.trim().length > 0) {
    return value;
  }
  if (Array.isArray(value) && value.length > 0) {
    return value[0] ?? null;
  }
  return null;
}

const sampleProductLinks = [
  { id: "101", name: "Wireless Noise-Canceling Headphones" },
  { id: "123", name: "Minimalist Leather Tote" },
  { id: "205", name: "Matte Ceramic Pour-Over Set" },
];

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const resolvedParams = await searchParams;
  const search = normalizeParam(resolvedParams.search);
  const page = normalizeParam(resolvedParams.page);
  const sort = normalizeParam(resolvedParams.sort);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-xl border border-slate-200 bg-white p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
            Store Catalog · Search Parameters
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Products
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            This page demonstrates reading URL search parameters (
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
              search
            </code>
            ,{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
              page
            </code>
            ,{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
              sort
            </code>
            ) in the Next.js App Router.
          </p>

          {/* Received Search Parameters */}
          <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
              Received Search Parameters
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  search
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  {search ?? "Not provided"}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  page
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  {page ?? "Not provided"}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  sort
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  {sort ?? "Not provided"}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/products?search=iphone"
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                ?search=iphone
              </Link>
              <Link
                href="/products?page=2"
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                ?page=2
              </Link>
              <Link
                href="/products?sort=price"
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                ?sort=price
              </Link>
              <Link
                href="/products?search=iphone&page=2&sort=price"
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                ?search=iphone&amp;page=2&amp;sort=price
              </Link>
              <Link
                href="/products"
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100"
              >
                Clear params
              </Link>
            </div>
          </div>

          {/* Sample Dynamic Product Links */}
          <div className="mt-10">
            <h2 className="text-lg font-semibold text-slate-900">
              Sample Product Routes
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any item to test the dynamic{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                /products/[id]
              </code>{" "}
              route.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {sampleProductLinks.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="rounded-lg border border-slate-200 p-5 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-teal-700">
                    ID: {product.id}
                  </p>
                  <h3 className="mt-1 font-semibold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500">
                    View /products/{product.id}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
