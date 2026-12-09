import Link from "next/link";

export default function MobileCategoryPage() {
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

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">
          Mobile Devices
        </h1>
        <p className="mt-3 max-w-2xl text-gray-600">
          Explore smartphones, protective cases, and fast-charging accessories
          under our Electronics department.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/products?category=electronics&subCategory=mobile"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Mobile Products
          </Link>
          <Link
            href="/categories/electronics"
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Back to Electronics
          </Link>
        </div>
      </div>
    </div>
  );
}
