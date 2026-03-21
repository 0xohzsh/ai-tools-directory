import { Category, ToolType } from "@/types";

export const TYPE_LABELS: Record<ToolType, string> = {
  skill: "Skill",
  mcp: "MCP Server",
  repo: "GitHub Repo",
  collection: "Collection",
  resource: "Resource",
};

export const TYPE_COLORS: Record<ToolType, string> = {
  skill: "bg-violet-100 text-violet-800",
  mcp: "bg-amber-100 text-amber-800",
  repo: "bg-sky-100 text-sky-800",
  collection: "bg-emerald-100 text-emerald-800",
  resource: "bg-rose-100 text-rose-800",
};

export const CATEGORY_ORDER: readonly Category[] = [
  "Documents & Office",
  "Design & Creative",
  "Dev & Engineering",
  "Marketing & SEO",
  "Knowledge & Learning",
  "MCP Servers",
  "Agent Frameworks",
  "Local AI",
  "Workflow & Automation",
  "Search & Data",
  "Dev Tools",
  "Agent Orchestration",
  "Infrastructure & Security",
  "Memory & Context",
  "Coding Agents",
  "MCP & Integrations",
  "Video & Media",
  "Collections & Resources",
];

export const CATEGORY_ICONS: Record<Category, string> = {
  "Documents & Office": "📄",
  "Design & Creative": "🎨",
  "Dev & Engineering": "👨‍💻",
  "Marketing & SEO": "📈",
  "Knowledge & Learning": "🧠",
  "MCP Servers": "🔌",
  "Agent Frameworks": "🤖",
  "Local AI": "💻",
  "Workflow & Automation": "⚡",
  "Search & Data": "🔍",
  "Dev Tools": "🛠️",
  "Agent Orchestration": "🎭",
  "Infrastructure & Security": "🔐",
  "Memory & Context": "📝",
  "Coding Agents": "💡",
  "MCP & Integrations": "🔗",
  "Video & Media": "📽️",
  "Collections & Resources": "📚",
};
