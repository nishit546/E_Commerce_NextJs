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
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-700">
            Search &amp; Filter Current Page ({initialProducts.length} items)
          </p>
          {(searchQuery ||
            selectedCategory !== "all" ||
            selectedSubCategory !== "all") && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Reset Client Filters
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="product-search"
              className="block text-xs font-medium text-gray-600"
            >
              Search by name
            </label>
            <input
              id="product-search"
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products..."
              className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="category-filter"
              className="block text-xs font-medium text-gray-600"
            >
              Category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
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
              className="block text-xs font-medium text-gray-600"
            >
              Subcategory
            </label>
            <select
              id="subcategory-filter"
              value={selectedSubCategory}
              onChange={(event) => setSelectedSubCategory(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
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
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-10 text-center">
          <p className="text-lg font-semibold text-gray-900">
            No products match your search or filters
          </p>
          <p className="mt-1 text-sm text-gray-600">
            {initialProducts.length === 0
              ? "Your catalog is currently empty. Add your first product in Admin!"
              : "Try adjusting your search term, category, or subcategory selection."}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {initialProducts.length > 0 ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Reset Client Filters
              </button>
            ) : (
              <Link
                href="/admin/products/new"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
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
                className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden rounded-lg bg-gray-100">
                    <Image
                      src={imageSrc}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-4 inline-block rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                    {product.brand} · {product.category}
                  </span>
                  <h2 className="mt-2 line-clamp-1 text-base font-semibold text-gray-900">
                    {product.name}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-600">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
                  <span className="font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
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
