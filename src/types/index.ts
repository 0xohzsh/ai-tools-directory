export type ToolType = "skill" | "mcp" | "repo" | "collection" | "resource";

export type Category =
  | "Documents & Office"
  | "Design & Creative"
  | "Dev & Engineering"
  | "Marketing & SEO"
  | "Knowledge & Learning"
  | "MCP Servers"
  | "Agent Frameworks"
  | "Local AI"
  | "Workflow & Automation"
  | "Search & Data"
  | "Dev Tools"
  | "Agent Orchestration"
  | "Infrastructure & Security"
  | "Memory & Context"
  | "Coding Agents"
  | "MCP & Integrations"
  | "Video & Media"
  | "Collections & Resources";

export interface Tool {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly type: ToolType;
  readonly category: Category;
  readonly url: string;
  readonly repo?: string; // "owner/repo" format for GitHub API
}

export interface GitHubStats {
  readonly stars: number;
  readonly forks: number;
  readonly updatedAt: string;
}

export type GitHubStatsMap = Readonly<Record<string, GitHubStats>>;
