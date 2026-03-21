import { Category } from "@/types";
import { CATEGORY_ICONS } from "./categories";

export function categoryToSlug(category: Category): string {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function slugToCategory(slug: string): Category | null {
  for (const cat of Object.keys(CATEGORY_ICONS) as Category[]) {
    if (categoryToSlug(cat) === slug) return cat;
  }
  return null;
}

export const CATEGORY_SEO: Record<
  Category,
  { readonly title: string; readonly description: string; readonly keywords: readonly string[] }
> = {
  "Documents & Office": {
    title: "Best AI Document Tools for Claude Code (2026)",
    description:
      "Top Claude Skills for PDF, DOCX, PPTX, and XLSX processing. Create, edit, and extract documents with AI — no manual work.",
    keywords: ["AI document tools", "Claude PDF skill", "AI spreadsheet", "DOCX generator"],
  },
  "Design & Creative": {
    title: "Best AI Design Tools — Frontend, Canvas & Creative Skills (2026)",
    description:
      "Claude Skills for frontend design, canvas graphics, algorithmic art, and theme generation. Escape AI slop aesthetics.",
    keywords: ["AI design tools", "frontend design skill", "AI art generator", "theme generator"],
  },
  "Dev & Engineering": {
    title: "Best AI Developer Skills — TDD, Debugging & Code Quality (2026)",
    description:
      "Battle-tested Claude Skills for developers. Superpowers, systematic debugging, context optimization, and more.",
    keywords: ["AI coding tools", "Claude developer skills", "TDD AI", "code quality tools"],
  },
  "Marketing & SEO": {
    title: "Best AI Marketing & SEO Tools for Claude Code (2026)",
    description:
      "Claude Skills for CRO, copywriting, SEO audits, email sequences, and brand guidelines. 20+ marketing skills in one place.",
    keywords: ["AI SEO tools", "AI marketing skills", "Claude SEO", "AI copywriting"],
  },
  "Knowledge & Learning": {
    title: "Best AI Knowledge Management Tools (2026)",
    description:
      "Claude Skills for NotebookLM integration and Obsidian. Auto-tagging, mind maps, flashcards, and vault-native workflows.",
    keywords: ["AI knowledge tools", "NotebookLM integration", "Obsidian AI", "AI note-taking"],
  },
  "MCP Servers": {
    title: "Best MCP Servers for Claude Code — Top 10 Picks (2026)",
    description:
      "Curated list of MCP servers that connect Claude Code to external tools. Tavily, Context7, Playwright, and more with setup guides.",
    keywords: ["MCP servers", "Model Context Protocol", "Claude Code MCP", "AI tool integrations"],
  },
  "Agent Frameworks": {
    title: "Best AI Agent Frameworks — Open Source (2026)",
    description:
      "Top open-source agent frameworks with live GitHub stats. AutoGPT, LangGraph, CrewAI, Dify, and more — compared and categorized.",
    keywords: ["AI agent frameworks", "AutoGPT alternatives", "LangGraph", "multi-agent AI"],
  },
  "Local AI": {
    title: "Best Local AI Tools — Run LLMs on Your Machine (2026)",
    description:
      "Run AI models locally with zero cloud dependency. Ollama, Open WebUI, LlamaFile, and Unsloth — compared with live stats.",
    keywords: ["local AI tools", "run LLM locally", "Ollama alternatives", "self-hosted AI"],
  },
  "Workflow & Automation": {
    title: "Best AI Workflow Automation Tools — Open Source (2026)",
    description:
      "Open-source workflow automation with AI. n8n, Langflow, and Huginn — visual builders, 400+ integrations, privacy-first.",
    keywords: ["AI workflow automation", "n8n alternatives", "AI automation tools", "Langflow"],
  },
  "Search & Data": {
    title: "Best AI Search & Data Tools — APIs, Pipelines & SQL (2026)",
    description:
      "AI-powered search engines, data pipelines, and natural language SQL tools. DSPy, Firecrawl, Vanna AI, and more.",
    keywords: ["AI search tools", "natural language SQL", "AI data pipeline", "Firecrawl"],
  },
  "Dev Tools": {
    title: "Best AI Dev Tools & Coding Agents (2026)",
    description:
      "AI-powered developer tools: spec-driven dev, deep research, browser inspection, TDD enforcement, and terminal agents.",
    keywords: ["AI dev tools", "AI coding agent", "Claude Code tools", "AI TDD"],
  },
  "Agent Orchestration": {
    title: "Best AI Agent Orchestration Tools (2026)",
    description:
      "Run multiple AI agents in parallel. gstack, claude-squad, figaro, and more — orchestrate Claude Code agent fleets.",
    keywords: ["AI agent orchestration", "parallel AI agents", "claude-squad", "multi-agent"],
  },
  "Infrastructure & Security": {
    title: "Best AI Infrastructure & Security Tools (2026)",
    description:
      "Secure sandboxes, governance toolkits, and isolated environments for AI agents. By Microsoft, Anthropic, Dagger, and more.",
    keywords: ["AI security tools", "agent sandbox", "AI governance", "container AI"],
  },
  "Memory & Context": {
    title: "Best AI Memory Systems for Agents (2026)",
    description:
      "Persistent memory and context management for AI agents. Mem9, Codefire, and Memobase — give your agents long-term recall.",
    keywords: ["AI memory systems", "agent memory", "persistent AI context", "LLM memory"],
  },
  "Coding Agents": {
    title: "Best AI Coding Agents (2026)",
    description:
      "Autonomous coding agents that write, test, and debug code. Terminal-native, IDE-integrated, and open source.",
    keywords: ["AI coding agents", "autonomous coding", "AI pair programming"],
  },
  "MCP & Integrations": {
    title: "Best MCP Integrations & Connectors (2026)",
    description:
      "MCP servers for browser automation, document conversion, and multi-server management. Playwright, FastMCP, and more.",
    keywords: ["MCP integrations", "MCP Playwright", "FastMCP", "MCP connectors"],
  },
  "Video & Media": {
    title: "Best AI Video & Media Tools — Open Source (2026)",
    description:
      "Generate and edit videos locally with AI. LTX Desktop, MetaClaw, and Vane — no cloud required.",
    keywords: ["AI video tools", "local AI video", "AI media generation", "LTX Desktop"],
  },
  "Collections & Resources": {
    title: "Best AI Tool Collections & Curated Lists (2026)",
    description:
      "Curated collections of AI tools, skills catalogs, and resource directories. Awesome Claude Skills, SkillsMP, and more.",
    keywords: ["AI tool collections", "awesome Claude skills", "AI resource lists"],
  },
};
