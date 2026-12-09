"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  price?: number;
  image?: string;
}

export default function AddToCartButton({
  productId,
  productName,
  price = 0,
  image = "/images/logo.png",
}: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: productId,
      name: productName,
      price,
      image,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2500);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 sm:w-auto"
        >
          {added ? "Added to Cart ✓" : "Add to Cart"}
        </button>

        {added && (
          <button
            type="button"
            onClick={openCart}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
          >
            View Cart
          </button>
        )}
      </div>

      {added && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
        >
          {productName} added to your shopping cart!
        </p>
      )}
    </div>
  );
}
