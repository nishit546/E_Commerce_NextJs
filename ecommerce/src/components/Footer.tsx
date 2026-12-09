import Link from "next/link";

const shopLinks = [
  { label: "All Products", href: "/products" },
  { label: "Electronics", href: "/products?category=electronics" },
  { label: "Clothing", href: "/products?category=clothing" },
  { label: "Accessories", href: "/products?category=accessories" },
  { label: "Home", href: "/products?category=home" },
];

const supportLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "My Account", href: "/account" },
  { label: "Admin Inventory", href: "/admin/products" },
];

export default function Footer() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-base font-bold text-gray-900">{storeName}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
              Thoughtfully curated essentials for everyday living—electronics,
              apparel, accessories, and home goods built to last.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-900">
              Shop
            </p>
            <ul className="mt-3 space-y-2">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-900">
              Company &amp; Support
            </p>
            <ul className="mt-3 space-y-2">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-gray-100 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
          <p>Free shipping over $75 · 30-day returns</p>
        </div>
      </div>
    </footer>
  );
}
