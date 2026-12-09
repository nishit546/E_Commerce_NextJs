"use client";

import { useState } from "react";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
}

export default function AddToCartButton({
  productId,
  productName,
}: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2500);
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 sm:w-auto"
      >
        {added ? "Added to Cart ✓" : "Add to Cart"}
      </button>

      {added && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
        >
          {productName} (ID: {productId}) added to cart!
        </p>
      )}
    </div>
  );
}
