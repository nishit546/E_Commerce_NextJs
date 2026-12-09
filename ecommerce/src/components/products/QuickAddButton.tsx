"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

interface QuickAddButtonProps {
  id: string;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
}

export default function QuickAddButton({
  id,
  name,
  price,
  image,
  inStock,
}: QuickAddButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    if (!inStock) return;
    addItem({ id, name, price, image }, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!inStock}
      className="mt-3 w-full rounded-md bg-gray-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-300"
    >
      {!inStock ? "Out of Stock" : added ? "Added ✓" : "Add to Cart"}
    </button>
  );
}
