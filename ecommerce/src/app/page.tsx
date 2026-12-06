import Image from "next/image";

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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Store Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt={`${storeName} logo`}
              width={40}
              height={40}
              priority
              className="h-10 w-10 rounded-lg object-contain"
            />
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              {storeName}
            </span>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            New Collection
          </span>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
                Curated Essentials
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {storeName}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Thoughtfully designed goods for everyday living. Discover
                timeless essentials crafted with clean materials, reliable
                quality, and modern simplicity.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-slate-800"
                >
                  Shop Collection
                </button>
                <span className="text-sm text-slate-500">
                  Free shipping on orders over $75
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products (Static Placeholder) */}
        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                Featured Highlights
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                A preview of our upcoming seasonal essentials.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPlaceholders.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex h-44 items-center justify-center rounded-lg bg-slate-100 text-xs font-medium uppercase tracking-wider text-slate-400">
                    Product Preview
                  </div>
                  <p className="mt-5 text-xs font-medium uppercase tracking-wider text-teal-700">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 text-base font-semibold text-slate-900">
                  {item.price}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-slate-500 sm:flex-row">
          <p>{storeName}</p>
          <p>Modern essentials for everyday life.</p>
        </div>
      </footer>
    </div>
  );
}
