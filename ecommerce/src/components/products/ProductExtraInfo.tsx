import type { Product } from "@/types/product";

interface ProductExtraInfoProps {
  product: Product;
}

export default async function ProductExtraInfo({
  product,
}: ProductExtraInfoProps) {
  // Development-only delay to demonstrate Suspense fallback behavior
  if (process.env.NODE_ENV === "development") {
    await new Promise((resolve) => setTimeout(resolve, 400));
  }

  return (
    <div className="rounded-2xl border border-[#E8E0D5] bg-[#EDF5F2]/60 p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#2D5A4C]">
        Additional Product Information · Suspense Section
      </p>
      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E8E0D5] bg-white p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-[#8C7F75]">
            Subcategory
          </dt>
          <dd className="mt-1 text-sm font-semibold capitalize text-[#241E1A]">
            {product.subcategory || "General"}
          </dd>
        </div>

        <div className="rounded-xl border border-[#E8E0D5] bg-white p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-[#8C7F75]">
            Customer Reviews
          </dt>
          <dd className="mt-1 text-sm font-semibold text-[#241E1A]">
            {product.reviewCount ?? 0} verified reviews
          </dd>
        </div>

        <div className="rounded-xl border border-[#E8E0D5] bg-white p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-[#8C7F75]">
            Availability Status
          </dt>
          <dd className="mt-1 text-sm font-semibold text-[#2D5A4C]">
            {product.stock > 0 ? `${product.stock} units ready to ship` : "Out of stock"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
