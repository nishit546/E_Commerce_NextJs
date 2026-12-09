import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Account Access
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
          Sign In Required
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          Please sign in to access your customer dashboard, order history, and
          saved preferences.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="inline-block rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
