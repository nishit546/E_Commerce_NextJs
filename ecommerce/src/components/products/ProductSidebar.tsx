import Link from "next/link";

const sidebarSections = [
  {
    title: "Categories",
    items: [
      { label: "Electronics", href: "/categories/electronics" },
      { label: "Clothing", href: "/shop/clothing" },
      { label: "Accessories", href: "/shop/accessories" },
      { label: "Home & Living", href: "/shop/home-living" },
    ],
  },
  {
    title: "Subcategories",
    items: [
      { label: "Mobile", href: "/categories/electronics/mobile" },
      { label: "Laptops", href: "/shop/electronics/laptops" },
      { label: "Headphones", href: "/shop/electronics/headphones" },
      { label: "Smart Watches", href: "/shop/electronics/smart-watches" },
    ],
  },
  {
    title: "Brands",
    items: [
      { label: "Apple", href: "/products?category=electronics" },
      { label: "Samsung", href: "/products?category=electronics" },
      { label: "Sony", href: "/products?category=electronics" },
      { label: "Dell", href: "/products?category=electronics" },
    ],
  },
];

export default function ProductSidebar() {
  return (
    <aside
      aria-label="Product navigation"
      className="w-full shrink-0 rounded-xl border border-gray-200 bg-white p-6 shadow-xs lg:w-64"
    >
      <div className="space-y-6">
        {sidebarSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              {section.title}
            </h2>
            <ul className="mt-3 space-y-1">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
