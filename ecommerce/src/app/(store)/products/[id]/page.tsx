import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import AddToCartButton from "@/components/products/AddToCartButton";
import InteractiveWrapper from "@/components/products/InteractiveWrapper";
import ProductExtraInfo from "@/components/products/ProductExtraInfo";
import QuantitySelector from "@/components/products/QuantitySelector";
import VariantSelector from "@/components/products/VariantSelector";
import { getProductById, getProducts } from "@/lib/services/product.service";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const result = await getProducts({ limit: 5 });

  return result.data.map((product) => ({
    id: String(product.id),
  }));
}

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const imageSrc = product.image || product.images?.[0] || "/images/logo.png";

  return (
    <div className="space-y-6 rounded-2xl border border-[#E8E0D5] bg-white p-8 shadow-xs">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32]">
        Product Details · Server Component
      </p>

      {/* Server-rendered product details composed inside a Client Component via children */}
      <InteractiveWrapper>
        <div className="grid gap-8 md:grid-cols-[240px_1fr]">
          <div className="relative h-60 w-full overflow-hidden rounded-xl border border-[#E8E0D5] bg-white">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 240px"
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A32]">
              <span>{product.brand}</span>
              <span>·</span>
              <span>{product.category}</span>
              <span>·</span>
              <span className="text-[#8C7F75]">ID: {product.id}</span>
            </div>

            <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#241E1A] sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#5E544C]">
              {product.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <p className="text-2xl font-bold text-[#241E1A]">
                {formatPrice(product.price)}
              </p>
              <span className="rounded-full bg-[#EDF5F2] px-3 py-1 text-xs font-semibold text-[#2D5A4C]">
                ★ {Number(product.rating).toFixed(1)} / 5
              </span>
              <span className="rounded-full bg-[#FDF2ED] px-3 py-1 text-xs font-semibold text-[#C85A32]">
                In Stock: {product.stock}
              </span>
            </div>
          </div>
        </div>
      </InteractiveWrapper>

      {/* Suspense-based asynchronous section */}
      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
            Loading additional product information...
          </div>
        }
      >
        <ProductExtraInfo product={product} />
      </Suspense>

      {/* Interactive Client Components receiving serializable props from Server */}
      <div className="space-y-6 border-t border-slate-200 pt-8">
        {product.variants && product.variants.length > 0 && (
          <VariantSelector variants={product.variants} />
        )}

        <QuantitySelector />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <AddToCartButton
            productId={String(product.id)}
            productName={product.name}
          />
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
