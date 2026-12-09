"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductFiltersProps {
  initialProducts: Product[];
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

export default function ProductFilters({
  initialProducts,
}: ProductFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState("all");

  const categories = Array.from(
    new Set(initialProducts.map((product) => product.category).filter(Boolean))
  );

  const subCategories = Array.from(
    new Set(
      initialProducts
        .map((product) => product.subcategory)
        .filter((sub): sub is string => Boolean(sub))
    )
  );

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredProducts = initialProducts.filter((product) => {
    if (
      normalizedSearch &&
      !product.name.toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }

    if (
      selectedCategory !== "all" &&
      product.category.toLowerCase() !== selectedCategory.toLowerCase()
    ) {
      return false;
    }

    if (
      selectedSubCategory !== "all" &&
      (product.subcategory || "").toLowerCase() !==
        selectedSubCategory.toLowerCase()
    ) {
      return false;
    }

    return true;
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedSubCategory("all");
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Client-Side Search & Filter Controls */}
      <div className="rounded-xl border border-[#E8E0D5] bg-[#FAF7F2] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2D5A4C]">
            Search &amp; Filter Current Page ({initialProducts.length} items)
          </p>
          {(searchQuery ||
            selectedCategory !== "all" ||
            selectedSubCategory !== "all") && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-semibold text-[#C85A32] hover:underline"
            >
              Reset Client Filters
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="product-search"
              className="block text-xs font-medium text-[#5E544C]"
            >
              Search by name
            </label>
            <input
              id="product-search"
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products..."
              className="mt-1.5 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm text-[#241E1A] placeholder:text-[#9E9287] focus:border-[#C85A32] focus:ring-2 focus:ring-[#C85A32]/15 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="category-filter"
              className="block text-xs font-medium text-[#5E544C]"
            >
              Category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm text-[#241E1A] focus:border-[#C85A32] focus:ring-2 focus:ring-[#C85A32]/15 focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="subcategory-filter"
              className="block text-xs font-medium text-[#5E544C]"
            >
              Subcategory
            </label>
            <select
              id="subcategory-filter"
              value={selectedSubCategory}
              onChange={(event) => setSelectedSubCategory(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm text-[#241E1A] focus:border-[#C85A32] focus:ring-2 focus:ring-[#C85A32]/15 focus:outline-none"
            >
              <option value="all">All Subcategories</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory} value={subCategory}>
                  {subCategory}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Filtered Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-[#E8E0D5] bg-[#FAF7F2] p-10 text-center">
          <p className="font-display text-lg font-semibold text-[#241E1A]">
            No products match your search or filters
          </p>
          <p className="mt-1 text-sm text-[#5E544C]">
            {initialProducts.length === 0
              ? "Your catalog is currently empty. Add your first product in Admin!"
              : "Try adjusting your search term, category, or subcategory selection."}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {initialProducts.length > 0 ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-full bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B04A26]"
              >
                Reset Client Filters
              </button>
            ) : (
              <Link
                href="/admin/products/new"
                className="rounded-full bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B04A26]"
              >
                + Add First Product
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const imageSrc =
              product.image || product.images?.[0] || "/images/logo.png";

            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E8E0D5] bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#D7C4B6] hover:shadow-md"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#FAF7F2]">
                    <Image
                      src={imageSrc}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-[#FDF2ED] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C85A32]">
                    {product.brand} · {product.category}
                  </span>
                  <h2 className="mt-2 line-clamp-1 text-base font-semibold text-[#241E1A]">
                    {product.name}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5E544C]">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F2ECE4] pt-3 text-sm">
                  <span className="font-bold text-[#241E1A]">
                    {formatPrice(product.price)}
                  </span>
                  <span className="rounded-full bg-[#EDF5F2] px-2.5 py-0.5 text-xs font-medium text-[#2D5A4C]">
                    ★ {Number(product.rating).toFixed(1)} · {product.stock} left
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
