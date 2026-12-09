"use client";

import { useState } from "react";

interface InteractiveWrapperProps {
  children: React.ReactNode;
}

export default function InteractiveWrapper({
  children,
}: InteractiveWrapperProps) {
  const [highlighted, setHighlighted] = useState(false);

  return (
    <div
      className={`rounded-xl border p-6 transition-colors ${
        highlighted
          ? "border-blue-500 bg-blue-50/40"
          : "border-gray-200 bg-gray-50"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-gray-200 pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Product Overview
        </span>
        <button
          type="button"
          onClick={() => setHighlighted((prev) => !prev)}
          className="rounded-md border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
        >
          {highlighted ? "Reset Highlight" : "Highlight Details"}
        </button>
      </div>

      {children}
    </div>
  );
}
