import Link from "next/link";

const featuredPlaceholders = [
  {
    id: 1,
    category: "Everyday Carry",
    title: "Minimalist Leather Tote",
    description: "Structured everyday tote crafted for work and weekend travel.",
    price: "$128.00",
    accent: "bg-[#FDF2ED] text-[#C85A32]",
    cardBg: "from-[#FDF2ED] to-[#F7E8DF]",
  },
  {
    id: 2,
    category: "Home & Living",
    title: "Matte Ceramic Pour-Over Set",
    description: "Hand-finished stoneware dripper and carafe for daily brewing.",
    price: "$64.00",
    accent: "bg-[#EDF5F2] text-[#2D5A4C]",
    cardBg: "from-[#EDF5F2] to-[#DFECE7]",
  },
  {
    id: 3,
    category: "Apparel",
    title: "Organic Cotton Overshirt",
    description: "Breathable midweight twill tailored with a relaxed, clean fit.",
    price: "$96.00",
    accent: "bg-[#F5EFE6] text-[#8A5A2B]",
    cardBg: "from-[#F5EFE6] to-[#EAE0D0]",
  },
];

export default function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E8E0D5] bg-gradient-to-br from-[#FDF2ED] via-[#FAF7F2] to-[#EDF5F2]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#E8C5B5] bg-[#FDF2ED] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#C85A32]">
              Seasonal Collection · Handpicked
            </span>
            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#241E1A] sm:text-5xl lg:text-6xl">
              {storeName}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5E544C]">
              Thoughtfully designed goods for everyday living. Discover warm,
              timeless essentials crafted with honest materials and enduring
              simplicity.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="rounded-full bg-[#C85A32] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B04A26]"
              >
                Shop Collection
              </Link>
              <Link
                href="/categories"
                className="rounded-full border border-[#D7CEC2] bg-white px-6 py-3.5 text-sm font-semibold text-[#241E1A] transition-colors hover:bg-[#F5EFE6]"
              >
                Explore Categories
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 border-t border-[#E8E0D5] pt-6 text-xs font-medium text-[#5E544C]">
              <span>Free shipping over $75</span>
              <span>·</span>
              <span>30-day easy returns</span>
              <span>·</span>
              <span>Crafted in small batches</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E0D5] bg-white/80 p-8 shadow-sm backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2D5A4C]">
              Why Shop With Us
            </p>
            <div className="mt-5 space-y-5">
              <div className="rounded-xl bg-[#FAF7F2] p-4">
                <h2 className="text-sm font-semibold text-[#241E1A]">
                  Warm Minimalist Aesthetic
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5E544C]">
                  Objects chosen to bring calm, texture, and lasting utility to
                  your daily routine.
                </p>
              </div>
              <div className="rounded-xl bg-[#FDF2ED] p-4">
                <h2 className="text-sm font-semibold text-[#241E1A]">
                  Direct From Makers
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5E544C]">
                  Transparent sourcing and fair pricing with zero unnecessary
                  markups.
                </p>
              </div>
              <div className="rounded-xl bg-[#EDF5F2] p-4">
                <h2 className="text-sm font-semibold text-[#241E1A]">
                  Manage Catalog Live
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5E544C]">
                  Powered by MongoDB &amp; Next.js App Router—browse or add
                  products in Admin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Highlights */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32]">
              Editor&apos;s Picks
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#241E1A]">
              Featured Highlights
            </h2>
            <p className="mt-1 text-sm text-[#5E544C]">
              A preview of our seasonal essentials.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#C85A32] hover:underline"
          >
            View all products &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPlaceholders.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#E8E0D5] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div
                  className={`flex h-44 items-center justify-center rounded-xl bg-gradient-to-br ${item.cardBg} text-xs font-semibold uppercase tracking-widest text-[#5E544C]`}
                >
                  {item.category}
                </div>
                <span
                  className={`mt-5 inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${item.accent}`}
                >
                  {item.category}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold text-[#241E1A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E544C]">
                  {item.description}
                </p>
              </div>
              <p className="mt-5 border-t border-[#F2ECE4] pt-4 text-base font-bold text-[#241E1A]">
                {item.price}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
