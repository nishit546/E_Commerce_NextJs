import Link from "next/link";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-2xl border border-[#E8E0D5] bg-white p-8 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32]">
            Category Hierarchy · Level 1 (Root)
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#241E1A]">
            All Categories
          </h1>
          <p className="mt-3 max-w-2xl text-[#5E544C]">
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
              className="rounded-xl border border-[#E8E0D5] bg-[#FDF2ED]/60 p-5 transition-colors hover:border-[#D7C4B6] hover:bg-[#FDF2ED]"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A32]">
                Level 2
              </p>
              <h2 className="mt-1 text-lg font-semibold text-[#241E1A]">
                Electronics
              </h2>
              <p className="mt-1 text-sm text-[#5E544C]">
                Navigate to /categories/electronics
              </p>
            </Link>

            <Link
              href="/categories/electronics/mobile"
              className="rounded-xl border border-[#E8E0D5] bg-[#EDF5F2]/60 p-5 transition-colors hover:border-[#B8D8CC] hover:bg-[#EDF5F2]"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2D5A4C]">
                Level 3
              </p>
              <h2 className="mt-1 text-lg font-semibold text-[#241E1A]">
                Mobile Devices
              </h2>
              <p className="mt-1 text-sm text-[#5E544C]">
                Navigate to /categories/electronics/mobile
              </p>
            </Link>
          </div>
        </div>
    </div>
  );
}
