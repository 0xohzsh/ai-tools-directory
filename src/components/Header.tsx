import Link from "next/link";

interface HeaderProps {
  readonly toolCount: number;
}

export default function Header({ toolCount }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              AI Tools Directory
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              {toolCount} curated tools — skills, MCP servers, and repos that
              actually matter.
            </p>
          </div>
          <Link
            href="/guide"
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            How to use
          </Link>
        </div>
      </div>
    </header>
  );
}
