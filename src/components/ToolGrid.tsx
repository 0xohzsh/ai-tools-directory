"use client";

import { useState, useMemo } from "react";
import { Tool, Category, ToolType, GitHubStatsMap } from "@/types";
import { CATEGORY_ORDER } from "@/lib/categories";
import { categoryToSlug } from "@/lib/slugs";
import SearchBar from "./SearchBar";
import FilterBar from "./FilterBar";
import ToolCard from "./ToolCard";
import Header from "./Header";

interface ToolGridProps {
  readonly tools: readonly Tool[];
  readonly stats: GitHubStatsMap;
}

export default function ToolGrid({ tools, stats }: ToolGridProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeType, setActiveType] = useState<ToolType | null>(null);
  // Compute category counts from the full list
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tool of tools) {
      counts[tool.category] = (counts[tool.category] ?? 0) + 1;
    }
    return counts;
  }, [tools]);

  // Get categories that actually exist in the data, in order
  const categories = useMemo(() => {
    const present = new Set(tools.map((t) => t.category));
    return CATEGORY_ORDER.filter((c) => present.has(c));
  }, [tools]);

  // Filtered tools
  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return tools.filter((tool) => {
      if (activeCategory && tool.category !== activeCategory) return false;
      if (activeType && tool.type !== activeType) return false;
      if (query) {
        return (
          tool.name.toLowerCase().includes(query) ||
          tool.description.toLowerCase().includes(query) ||
          tool.category.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [tools, search, activeCategory, activeType]);

  // Group by category for display
  const grouped = useMemo(() => {
    const groups = new Map<Category, Tool[]>();
    for (const tool of filtered) {
      const existing = groups.get(tool.category) ?? [];
      groups.set(tool.category, [...existing, tool]);
    }
    // Sort by CATEGORY_ORDER
    return CATEGORY_ORDER.filter((c) => groups.has(c)).map((c) => ({
      category: c,
      tools: groups.get(c)!,
    }));
  }, [filtered]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header toolCount={tools.length} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search + Filters */}
        <div className="space-y-4">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar
            categories={categories}
            activeCategory={activeCategory}
            activeType={activeType}
            onCategoryChange={setActiveCategory}
            onTypeChange={setActiveType}
            categoryCounts={categoryCounts}
          />
        </div>

        {/* Results count */}
        <p className="mt-6 text-sm text-gray-500">
          Showing {filtered.length} of {tools.length} tools
        </p>

        {/* Grouped grid */}
        <div className="mt-6 space-y-10">
          {grouped.map(({ category, tools: categoryTools }) => (
            <section key={category}>
              <a
                href={`/category/${categoryToSlug(category)}`}
                className="mb-4 inline-flex items-center gap-2 text-lg font-semibold text-gray-800 hover:text-gray-600"
              >
                {category}
                <svg className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categoryTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    stats={tool.repo ? stats[tool.repo] : undefined}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg text-gray-400">No tools found.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory(null);
                setActiveType(null);
              }}
              className="mt-2 text-sm text-gray-500 underline hover:text-gray-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
