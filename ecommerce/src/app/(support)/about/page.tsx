import Link from "next/link";

export default function AboutPage() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-2xl border border-[#E8E0D5] bg-white p-8 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32]">
          Static Rendering · /about
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#241E1A]">
          About {storeName}
        </h1>
        <p className="mt-3 max-w-2xl text-[#5E544C]">
          {storeName} is a modern storefront built with Next.js App Router,
          focused on clean design, reliable everyday essentials, and fast
          server-rendered shopping experiences.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E8E0D5] bg-[#FDF2ED]/60 p-5">
            <h2 className="text-sm font-semibold text-[#241E1A]">
              Curated Quality
            </h2>
            <p className="mt-1.5 text-sm text-[#5E544C]">
              Every item in our catalog is selected for durability, thoughtful
              materials, and everyday utility.
            </p>
          </div>
          <div className="rounded-xl border border-[#E8E0D5] bg-[#EDF5F2]/60 p-5">
            <h2 className="text-sm font-semibold text-[#241E1A]">
              Static Performance
            </h2>
            <p className="mt-1.5 text-sm text-[#5E544C]">
              This page is statically rendered at build time with zero
              request-specific dependencies.
            </p>
          </div>
          <div className="rounded-xl border border-[#E8E0D5] bg-[#FAF7F2] p-5">
            <h2 className="text-sm font-semibold text-[#241E1A]">
              Customer Support
            </h2>
            <p className="mt-1.5 text-sm text-[#5E544C]">
              Have questions? Visit our{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#C85A32] hover:underline"
              >
                Contact page
              </Link>{" "}
              or review our{" "}
              <Link
                href="/terms"
                className="font-semibold text-[#C85A32] hover:underline"
              >
                Terms
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
