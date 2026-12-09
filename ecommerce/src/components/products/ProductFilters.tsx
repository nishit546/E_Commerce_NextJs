"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import type { Product } from "@/types/product";

interface ProductFiltersProps {
  initialProducts: Product[];
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc";

export default function ProductFilters({
  initialProducts,
}: ProductFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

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

  const filteredProducts = initialProducts
    .filter((product) => {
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
    })
    .sort((a, b) => {
      const priceA = typeof a.price === "number" ? a.price : 0;
      const priceB = typeof b.price === "number" ? b.price : 0;
      if (sortBy === "price-asc") return priceA - priceB;
      if (sortBy === "price-desc") return priceB - priceA;
      if (sortBy === "rating-desc") return Number(b.rating) - Number(a.rating);
      return 0;
    });

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "all" ||
    selectedSubCategory !== "all" ||
    sortBy !== "featured";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedSubCategory("all");
    setSortBy("featured");
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Search, Filter & Sort Controls */}
      <div className="rounded-lg border border-gray-200 bg-[#F7F7F8] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-700">
            Filter &amp; Sort ({filteredProducts.length} of{" "}
            {initialProducts.length} shown)
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Reset All
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
              className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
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
              className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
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
              className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
            >
              <option value="all">All Subcategories</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory} value={subCategory}>
                  {subCategory}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sort-select"
              className="block text-xs font-medium text-gray-600"
            >
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filtered Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-[#F7F7F8] p-10 text-center">
          <p className="text-base font-semibold text-gray-900">
            No products match your search or filters
          </p>
          <p className="mt-1 text-sm text-gray-600">
            {initialProducts.length === 0
              ? "Your catalog is currently empty. Add your first product in Admin."
              : "Try adjusting your search term, category, or subcategory selection."}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {initialProducts.length > 0 ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Reset Filters
              </button>
            ) : (
              <Link
                href="/admin/products/new"
                className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                + Add First Product
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
