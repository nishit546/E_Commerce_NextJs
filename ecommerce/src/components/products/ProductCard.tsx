import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageSrc = product.image || product.images?.[0] || "/images/logo.png";

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-gray-300"
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-gray-100">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <p className="mt-3.5 text-xs font-medium text-gray-500">
          {product.brand} · {product.category}
        </p>
        <h2 className="mt-1 line-clamp-1 text-sm font-semibold text-gray-900 group-hover:text-blue-600">
          {product.name}
        </h2>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-600">
          {product.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
        <span className="text-sm font-bold text-gray-900">
          {formatPrice(product.price)}
        </span>
        <span className="text-xs font-medium text-gray-500">
          ★ {Number(product.rating).toFixed(1)} ·{" "}
          <span className={product.stock > 0 ? "text-emerald-700" : "text-rose-600"}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
        </span>
      </div>
    </Link>
  );
}
