import Link from "next/link";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Category Hierarchy · Level 1 (Root)
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            All Categories
          </h1>
          <p className="mt-3 max-w-2xl text-gray-600">
            You are viewing the top-level categories index at{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
              /categories
            </code>
            . Select a nested category below to explore deeper levels in the
            hierarchy.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              href="/categories/electronics"
              className="rounded-lg border border-gray-200 bg-gray-50 p-5 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Level 2
              </p>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">
                Electronics
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Navigate to /categories/electronics
              </p>
            </Link>

            <Link
              href="/categories/electronics/mobile"
              className="rounded-lg border border-gray-200 bg-gray-50 p-5 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Level 3
              </p>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">
                Mobile Devices
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Navigate to /categories/electronics/mobile
              </p>
            </Link>
          </div>
        </div>
    </div>
  );
}
