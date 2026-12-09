import Image from "next/image";
import Link from "next/link";

const featuredProducts = [
  {
    id: 1,
    category: "Accessories",
    href: "/products?category=accessories",
    title: "Structured Everyday Tote",
    description: "Spacious canvas and leather tote crafted for work and weekend travel.",
    price: "$128.00",
    image:
      "https://images.unsplash.com/photo-1622560480605-d83c5a5f2c52?w=600&h=450&fit=crop&auto=format&q=80",
  },
  {
    id: 2,
    category: "Home",
    href: "/products?category=home",
    title: "Ceramic Pour-Over Coffee Set",
    description: "Hand-glazed stoneware dripper and carafe for daily brewing.",
    price: "$54.00",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=450&fit=crop&auto=format&q=80",
  },
  {
    id: 3,
    category: "Clothing",
    href: "/products?category=clothing",
    title: "Organic Cotton Overshirt",
    description: "Breathable midweight cotton twill tailored with a relaxed, clean fit.",
    price: "$96.00",
    image:
      "https://images.unsplash.com/photo-1523381210434-52494de1db93?w=600&h=450&fit=crop&auto=format&q=80",
  },
];

export default function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-gray-200 bg-gradient-to-b from-blue-50/70 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              New Season Arrivals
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

          <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:h-96">
            <Image
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&h=700&fit=crop&auto=format&q=80"
              alt="Curated electronics and everyday essentials"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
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
              Popular essentials handpicked from our catalog.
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
          {featuredProducts.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-4 inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
              <p className="mt-5 border-t border-gray-100 pt-4 text-base font-bold text-gray-900">
                {item.price}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
