"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Contact", href: "/contact" },
  { label: "Admin", href: "/admin/products" },
];

export default function Navbar() {
  const pathname = usePathname();
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href === "/admin/products") {
      return pathname.startsWith("/admin");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E0D5] bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E0D5] bg-white p-1 shadow-xs transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt={`${storeName} logo`}
              width={32}
              height={32}
              priority
              className="h-8 w-8 rounded-lg object-contain"
            />
          </div>
          <div>
            <span className="font-display text-lg font-semibold tracking-tight text-[#241E1A]">
              {storeName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-[#8C7F75]">
              Curated Goods
            </span>
          </div>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-1.5"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-[#C85A32] text-white shadow-xs"
                    : "text-[#5E544C] hover:bg-[#EFE8DE] hover:text-[#241E1A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
