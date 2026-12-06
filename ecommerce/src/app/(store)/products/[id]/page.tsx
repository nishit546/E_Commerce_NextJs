import Link from "next/link";
import BackButton from "@/components/BackButton";
import Navbar from "@/components/Navbar";

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-xl border border-slate-200 bg-white p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
            Dynamic Product Route · /products/[id]
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Product Details
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            This dynamic route reads the{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
              id
            </code>{" "}
            parameter directly from the URL without needing separate page files
            for each product.
          </p>

          <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Received Product ID
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {id}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <BackButton label="Back to Previous Page" />
            <Link
              href="/products"
              className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              All Products
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
