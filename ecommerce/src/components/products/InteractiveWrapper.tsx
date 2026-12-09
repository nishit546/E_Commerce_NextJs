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
      className={`rounded-2xl border p-6 transition-colors ${
        highlighted
          ? "border-[#C85A32] bg-[#FDF2ED]"
          : "border-[#E8E0D5] bg-[#FAF7F2]"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#E8E0D5] pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7F75]">
          Product Overview
        </span>
        <button
          type="button"
          onClick={() => setHighlighted((prev) => !prev)}
          className="rounded-full border border-[#D7CEC2] bg-white px-3.5 py-1 text-xs font-medium text-[#5E544C] hover:bg-[#EFE8DE]"
        >
          {highlighted ? "Reset Highlight" : "Highlight Details"}
        </button>
      </div>

      {children}
    </div>
  );
}
