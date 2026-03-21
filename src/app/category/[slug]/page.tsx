import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { tools, getUniqueRepos } from "@/data/tools";
import { fetchAllStats } from "@/lib/github";
import { CATEGORY_ICONS, CATEGORY_ORDER } from "@/lib/categories";
import { categoryToSlug, slugToCategory, CATEGORY_SEO } from "@/lib/slugs";
import { Category } from "@/types";
import ToolCard from "@/components/ToolCard";

export const revalidate = 86400;

// Generate all category pages at build time
export function generateStaticParams() {
  const categories = new Set(tools.map((t) => t.category));
  return [...categories].map((cat) => ({ slug: categoryToSlug(cat) }));
}

// Dynamic SEO metadata per category
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = slugToCategory(slug);
  if (!category) return {};

  const seo = CATEGORY_SEO[category];
  const categoryTools = tools.filter((t) => t.category === category);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords as string[],
    alternates: { canonical: `/category/${slug}` },
    openGraph: {
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = slugToCategory(slug);
  if (!category) notFound();

  const categoryTools = tools.filter((t) => t.category === category);
  const repos = getUniqueRepos(categoryTools);
  const stats = await fetchAllStats(repos);

  // Get related categories (same tool type, excluding current)
  const currentTypes = new Set(categoryTools.map((t) => t.type));
  const relatedCategories = CATEGORY_ORDER.filter(
    (c) =>
      c !== category &&
      tools.some((t) => t.category === c && currentTypes.has(t.type))
  ).slice(0, 4);

  const seo = CATEGORY_SEO[category];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            &larr; All tools
          </Link>
          <Link
            href="/guide"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            How to use
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="flex items-center gap-3">
          <span className="text-4xl">{CATEGORY_ICONS[category]}</span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {category}
            </h1>
            <p className="mt-1 text-gray-600">
              {categoryTools.length} tools in this category
            </p>
          </div>
        </div>

        {/* SEO intro paragraph */}
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
          {seo.description}
        </p>

        {/* Tool grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              stats={tool.repo ? stats[tool.repo] : undefined}
            />
          ))}
        </div>

        {/* Related categories */}
        {relatedCategories.length > 0 && (
          <section className="mt-16">
            <h2 className="text-lg font-semibold text-gray-800">
              Related categories
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {relatedCategories.map((cat) => {
                const count = tools.filter(
                  (t) => t.category === cat
                ).length;
                return (
                  <Link
                    key={cat}
                    href={`/category/${categoryToSlug(cat)}`}
                    className="group rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:shadow-md"
                  >
                    <span className="text-xl">
                      {CATEGORY_ICONS[cat]}
                    </span>
                    <h3 className="mt-2 text-sm font-semibold text-gray-900 group-hover:text-gray-700">
                      {cat}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {count} tools
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Back link */}
        <div className="mt-12 border-t border-gray-200 pt-8 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            &larr; Browse all {tools.length} tools
          </Link>
        </div>
      </main>
    </div>
  );
}
