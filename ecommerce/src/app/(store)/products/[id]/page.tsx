import Image from "next/image";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import AddToCartButton from "@/components/products/AddToCartButton";
import InteractiveWrapper from "@/components/products/InteractiveWrapper";
import QuantitySelector from "@/components/products/QuantitySelector";
import VariantSelector from "@/components/products/VariantSelector";
import { getProductById } from "@/lib/products";

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
          Dynamic Product Route · /products/[id]
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Product Not Found
        </h1>
        <p className="mt-3 max-w-xl text-slate-600">
          No product matched ID{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm">
            {id}
          </code>
          . Try selecting one of the available products from the catalog.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <BackButton label="Back to Previous Page" />
          <Link
            href="/products"
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
        Dynamic Product Route · Server Component
      </p>

      {/* Server-rendered product details composed inside a Client Component via children */}
      <div className="mt-4">
        <InteractiveWrapper>
          <div className="grid gap-8 md:grid-cols-[200px_1fr]">
            <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-white p-6">
              <Image
                src={product.images[0] ?? "/images/logo.png"}
                alt={product.name}
                width={140}
                height={140}
                className="h-32 w-32 object-contain"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-teal-700">
                <span>{product.brand}</span>
                <span>·</span>
                <span>{product.category}</span>
                <span>·</span>
                <span>ID: {product.id}</span>
              </div>

              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {product.name}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-6">
                <p className="text-2xl font-bold text-slate-900">
                  ${product.price.toFixed(2)}
                </p>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                  Rating: {product.rating.toFixed(1)} / 5
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                  In Stock: {product.stock}
                </span>
              </div>
            </div>
          </div>
        </InteractiveWrapper>
      </div>

      {/* Interactive Client Components receiving serializable props from Server */}
      <div className="mt-8 space-y-6 border-t border-slate-200 pt-8">
        <VariantSelector variants={product.variants} />

        <QuantitySelector />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <AddToCartButton productId={product.id} productName={product.name} />
          <BackButton label="Back to Previous Page" />
          <Link
            href="/products"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            All Products
          </Link>
        </div>
      </div>
    </div>
  );
}
