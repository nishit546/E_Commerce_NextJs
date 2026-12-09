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
        className="w-full rounded-full bg-[#C85A32] px-7 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#B04A26] sm:w-auto"
      >
        {added ? "Added to Cart ✓" : "Add to Cart"}
      </button>

      {added && (
        <p
          role="status"
          className="rounded-xl border border-[#B8D8CC] bg-[#EDF5F2] px-4 py-2.5 text-sm font-medium text-[#2D5A4C]"
        >
          {productName} (ID: {productId}) added to cart!
        </p>
      )}
    </div>
  );
}
