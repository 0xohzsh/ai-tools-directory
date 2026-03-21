"use client";

import { Category, ToolType } from "@/types";
import { TYPE_LABELS, TYPE_COLORS } from "@/lib/categories";

interface FilterBarProps {
  readonly categories: readonly Category[];
  readonly activeCategory: Category | null;
  readonly activeType: ToolType | null;
  readonly onCategoryChange: (category: Category | null) => void;
  readonly onTypeChange: (type: ToolType | null) => void;
  readonly categoryCounts: Readonly<Record<string, number>>;
}

const TYPE_OPTIONS: readonly ToolType[] = [
  "skill",
  "mcp",
  "repo",
  "collection",
  "resource",
];

export default function FilterBar({
  categories,
  activeCategory,
  activeType,
  onCategoryChange,
  onTypeChange,
  categoryCounts,
}: FilterBarProps) {
  return (
    <div className="space-y-4">
      {/* Type filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onTypeChange(null)}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            activeType === null
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All types
        </button>
        {TYPE_OPTIONS.map((type) => (
          <button
            key={type}
            onClick={() => onTypeChange(activeType === type ? null : type)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              activeType === type
                ? "bg-gray-900 text-white"
                : `${TYPE_COLORS[type]} hover:opacity-80`
            }`}
          >
            {TYPE_LABELS[type]}
          </button>
        ))}
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange(null)}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            activeCategory === null
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              onCategoryChange(activeCategory === cat ? null : cat)
            }
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              activeCategory === cat
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
            <span className="ml-1 opacity-60">{categoryCounts[cat] ?? 0}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
