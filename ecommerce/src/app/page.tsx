import Link from "next/link";

const featuredPlaceholders = [
  {
    id: 1,
    category: "Everyday Carry",
    title: "Minimalist Leather Tote",
    description: "Structured everyday tote crafted for work and weekend travel.",
    price: "$128.00",
  },
  {
    id: 2,
    category: "Home & Living",
    title: "Matte Ceramic Pour-Over Set",
    description: "Hand-finished stoneware dripper and carafe for daily brewing.",
    price: "$64.00",
  },
  {
    id: 3,
    category: "Apparel",
    title: "Organic Cotton Overshirt",
    description: "Breathable midweight twill tailored with a relaxed, clean fit.",
    price: "$96.00",
  },
];

export default function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-gray-200 bg-gradient-to-b from-blue-50/70 to-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              New Collection
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              {storeName}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Thoughtfully designed goods for everyday living. Discover quality
              essentials built for comfort, durability, and modern style.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
              >
                Shop Collection
              </Link>
              <Link
                href="/categories"
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Browse Categories
              </Link>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Free shipping on orders over $75 · Easy 30-day returns
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Featured Highlights
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              A preview of our popular seasonal essentials.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            View all products &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPlaceholders.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex h-44 items-center justify-center rounded-lg bg-gray-100 text-xs font-medium uppercase tracking-wider text-gray-400">
                  Product Preview
                </div>
                <span className="mt-4 inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
              <p className="mt-5 border-t border-gray-100 pt-4 text-base font-bold text-gray-900">
                {item.price}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
