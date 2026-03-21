import { Tool, GitHubStats } from "@/types";
import { TYPE_LABELS, TYPE_COLORS, CATEGORY_ICONS } from "@/lib/categories";

function formatNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return num.toString();
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays < 30) return `${diffDays}d ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

interface ToolCardProps {
  readonly tool: Tool;
  readonly stats?: GitHubStats;
}

export default function ToolCard({ tool, stats }: ToolCardProps) {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
    >
      {/* Top row: icon + type badge */}
      <div className="flex items-start justify-between">
        <span className="text-2xl" role="img" aria-label={tool.category}>
          {CATEGORY_ICONS[tool.category]}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${TYPE_COLORS[tool.type]}`}
        >
          {TYPE_LABELS[tool.type]}
        </span>
      </div>

      {/* Name */}
      <h3 className="mt-3 text-base font-semibold text-gray-900 group-hover:text-gray-700">
        {tool.name}
      </h3>

      {/* Description */}
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-gray-500">
        {tool.description}
      </p>

      {/* Footer: GitHub stats */}
      <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-3 text-xs text-gray-400">
        {stats ? (
          <>
            <span className="flex items-center gap-1" title="Stars">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
              </svg>
              {formatNumber(stats.stars)}
            </span>
            <span className="flex items-center gap-1" title="Forks">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 16 16">
                <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
              </svg>
              {formatNumber(stats.forks)}
            </span>
            {stats.updatedAt && (
              <span className="ml-auto" title="Last updated">
                Updated {formatDate(stats.updatedAt)}
              </span>
            )}
          </>
        ) : tool.repo ? (
          <span className="text-gray-300">Loading stats...</span>
        ) : (
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Visit
          </span>
        )}
      </div>
    </a>
  );
}
