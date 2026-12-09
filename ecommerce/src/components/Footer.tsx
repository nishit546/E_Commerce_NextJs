import Link from "next/link";

const footerLinks = [
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Terms", href: "/terms" },
  { label: "Account", href: "/account" },
];

export default function Footer() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <footer className="border-t border-[#E8E0D5] bg-[#1F2924] text-[#F5EFE6]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-semibold text-white">
            {storeName}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#C9C1B6]">
            Thoughtfully designed goods and warm everyday essentials crafted for
            modern living.
          </p>
          <p className="mt-4 text-xs text-[#9E9589]">
            &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#E2D9CE] transition-colors hover:text-[#F4A27E]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
