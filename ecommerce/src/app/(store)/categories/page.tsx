import Link from "next/link";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Browse Store
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
          All Categories
        </h1>
        <p className="mt-3 max-w-2xl text-gray-600">
          Explore our curated departments to find everyday essentials, tech, and
          lifestyle products.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/categories/electronics"
            className="rounded-lg border border-gray-200 bg-gray-50 p-5 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Department
            </p>
            <h2 className="mt-1 text-lg font-semibold text-gray-900">
              Electronics
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Audio, mobile devices, accessories, and everyday tech.
            </p>
          </Link>

          <Link
            href="/categories/electronics/mobile"
            className="rounded-lg border border-gray-200 bg-gray-50 p-5 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Featured Collection
            </p>
            <h2 className="mt-1 text-lg font-semibold text-gray-900">
              Mobile Devices
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Smartphones, chargers, and portable accessories.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
