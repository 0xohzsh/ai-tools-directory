import Link from "next/link";

export const metadata = {
  title: "How to Install Claude Skills & MCP Servers — Step-by-Step Guide",
  description:
    "Learn how to install and create Claude Code Skills and MCP Servers. Covers setup, frontmatter config, scopes, and team sharing with examples.",
  alternates: {
    canonical: "/guide",
  },
  openGraph: {
    title: "How to Install Claude Skills & MCP Servers",
    description:
      "Step-by-step guide to installing Skills and MCP Servers for Claude Code. Includes setup, config, and team sharing.",
  },
};

function Section({
  title,
  children,
}: {
  readonly title: string;
  readonly children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <div className="mt-4 space-y-4 text-gray-600 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function CodeBlock({
  children,
  title,
}: {
  readonly children: string;
  readonly title?: string;
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 overflow-hidden">
      {title && (
        <div className="border-b border-gray-200 bg-gray-100 px-4 py-2 text-xs font-medium text-gray-500">
          {title}
        </div>
      )}
      <pre className="overflow-x-auto p-4 text-sm text-gray-800">
        <code>{children}</code>
      </pre>
    </div>
  );
}

function InfoCard({
  emoji,
  title,
  children,
}: {
  readonly emoji: string;
  readonly title: string;
  readonly children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{emoji}</span>
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <div className="mt-1 text-sm text-gray-600">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            &larr; Back to Directory
          </Link>
          <nav className="flex gap-6 text-sm font-medium text-gray-500">
            <a href="#skills" className="hover:text-gray-900">
              Skills
            </a>
            <a href="#mcp" className="hover:text-gray-900">
              MCP Servers
            </a>
            <a href="#resources" className="hover:text-gray-900">
              Resources
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero */}
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          How to Use Skills & MCP Servers
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Skills teach Claude <strong>how</strong> to do things. MCP servers
          give Claude <strong>access</strong> to external tools and data.
          Together, they turn Claude Code into a customizable AI development
          environment.
        </p>

        {/* Quick comparison */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <InfoCard emoji="📚" title="Skills">
            <p>
              Markdown files with instructions that extend Claude&apos;s
              capabilities. Think of them as playbooks — coding standards,
              deployment workflows, debugging strategies.
            </p>
          </InfoCard>
          <InfoCard emoji="🔌" title="MCP Servers">
            <p>
              Connections to external tools and services via the Model Context
              Protocol. They let Claude read databases, call APIs, automate
              browsers, and more.
            </p>
          </InfoCard>
        </div>

        {/* ─── SKILLS ─────────────────────────────────────────────── */}
        <div id="skills" className="scroll-mt-8">
          <Section title="What Are Skills?">
            <p>
              A skill is a <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">SKILL.md</code> file
              that gives Claude a detailed playbook for a specific task or domain. Skills can spawn
              parallel agents, read files, execute scripts, and adapt to your codebase.
            </p>
            <p>
              Claude uses skills automatically when they&apos;re relevant to your conversation,
              or you can invoke them directly with <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">/skill-name</code>.
            </p>
            <p>
              Skills follow the open{" "}
              <a href="https://agentskills.io" className="text-gray-900 underline" target="_blank" rel="noopener noreferrer">
                Agent Skills
              </a>{" "}
              standard, which works across multiple AI coding tools.
            </p>
          </Section>

          <Section title="Installing a Skill">
            <p>
              Skills live in a <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">skills/</code> directory.
              Where you put them determines who can use them:
            </p>

            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Scope</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Path</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Applies to</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Personal</td>
                    <td className="px-4 py-3"><code className="text-xs">~/.claude/skills/&lt;name&gt;/SKILL.md</code></td>
                    <td className="px-4 py-3 text-gray-600">All your projects</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Project</td>
                    <td className="px-4 py-3"><code className="text-xs">.claude/skills/&lt;name&gt;/SKILL.md</code></td>
                    <td className="px-4 py-3 text-gray-600">This project only</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Enterprise</td>
                    <td className="px-4 py-3"><code className="text-xs">Managed settings</code></td>
                    <td className="px-4 py-3 text-gray-600">All users in organization</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm text-gray-500">
              When skills share the same name across levels, higher-priority locations win:
              enterprise &gt; personal &gt; project.
            </p>

            <h3 className="mt-6 text-lg font-semibold text-gray-900">
              Step-by-step install
            </h3>

            <CodeBlock title="1. Clone or copy the skill into your skills directory">
{`# Personal (available in all projects)
mkdir -p ~/.claude/skills/
cd ~/.claude/skills/
git clone https://github.com/example/my-skill.git

# Or for project-only
mkdir -p .claude/skills/
cd .claude/skills/
git clone https://github.com/example/my-skill.git`}
            </CodeBlock>

            <CodeBlock title="2. Verify the skill has a SKILL.md file">
{`ls ~/.claude/skills/my-skill/SKILL.md
# Should exist — this is the entrypoint`}
            </CodeBlock>

            <CodeBlock title="3. Restart Claude Code and test">
{`# Claude will auto-discover the skill
# Invoke it directly:
/my-skill

# Or let Claude use it automatically when relevant`}
            </CodeBlock>
          </Section>

          <Section title="Creating Your Own Skill">
            <p>
              Every skill needs a <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">SKILL.md</code> file
              with two parts: YAML frontmatter (between <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">---</code> markers)
              and markdown instructions.
            </p>

            <CodeBlock title="~/.claude/skills/explain-code/SKILL.md">
{`---
name: explain-code
description: Explains code with visual diagrams and analogies
---

When explaining code, always include:

1. **Start with an analogy** — compare to everyday life
2. **Draw a diagram** — use ASCII art for flow/structure
3. **Walk through the code** — step-by-step
4. **Highlight a gotcha** — common mistakes`}
            </CodeBlock>

            <h3 className="mt-6 text-lg font-semibold text-gray-900">
              Frontmatter options
            </h3>

            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Field</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3"><code className="text-xs">name</code></td>
                    <td className="px-4 py-3 text-gray-600">Display name and /slash-command. Defaults to directory name.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3"><code className="text-xs">description</code></td>
                    <td className="px-4 py-3 text-gray-600">Helps Claude decide when to auto-load the skill.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3"><code className="text-xs">disable-model-invocation</code></td>
                    <td className="px-4 py-3 text-gray-600">Set to <code className="text-xs">true</code> to only allow manual /invoke.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3"><code className="text-xs">user-invocable</code></td>
                    <td className="px-4 py-3 text-gray-600">Set to <code className="text-xs">false</code> to hide from / menu (background knowledge).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3"><code className="text-xs">allowed-tools</code></td>
                    <td className="px-4 py-3 text-gray-600">Restrict which tools Claude can use during this skill.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3"><code className="text-xs">context</code></td>
                    <td className="px-4 py-3 text-gray-600">Set to <code className="text-xs">fork</code> to run in isolated subagent.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3"><code className="text-xs">model</code></td>
                    <td className="px-4 py-3 text-gray-600">Override the model used when this skill is active.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-6 text-lg font-semibold text-gray-900">
              Skill directory structure
            </h3>
            <CodeBlock>
{`my-skill/
├── SKILL.md           # Main instructions (required)
├── template.md        # Template for Claude to fill in
├── examples/
│   └── sample.md      # Example output
└── scripts/
    └── validate.sh    # Script Claude can execute`}
            </CodeBlock>
            <p className="text-sm text-gray-500">
              Keep SKILL.md under 500 lines. Move detailed reference material to separate files
              and reference them from SKILL.md.
            </p>
          </Section>

          <Section title="Passing Arguments to Skills">
            <p>
              Use <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">$ARGUMENTS</code> in your skill
              content. When you run <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">/fix-issue 123</code>,
              it gets replaced with <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">123</code>.
            </p>
            <CodeBlock title="Example: fix a GitHub issue by number">
{`---
name: fix-issue
description: Fix a GitHub issue
disable-model-invocation: true
---

Fix GitHub issue $ARGUMENTS following our coding standards.

1. Read the issue description
2. Implement the fix
3. Write tests
4. Create a commit`}
            </CodeBlock>
            <p>
              Access individual arguments with <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">$0</code>,{" "}
              <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">$1</code>,{" "}
              <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">$2</code> for positional args.
            </p>
          </Section>
        </div>

        {/* ─── MCP SERVERS ────────────────────────────────────────── */}
        <div id="mcp" className="scroll-mt-8">
          <Section title="What Are MCP Servers?">
            <p>
              MCP (Model Context Protocol) is an open standard for connecting AI tools to
              external services. MCP servers give Claude Code access to databases, APIs,
              browsers, issue trackers, and more.
            </p>
            <p>With MCP servers connected, you can ask Claude to:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>Implement features from issue trackers (Jira, Linear, GitHub Issues)</li>
              <li>Query databases directly (PostgreSQL, Supabase)</li>
              <li>Analyze monitoring data (Sentry, Datadog)</li>
              <li>Automate browser testing (Playwright)</li>
              <li>Search the web with structured results (Tavily)</li>
              <li>Inject up-to-date library docs (Context7)</li>
            </ul>
          </Section>

          <Section title="Installing an MCP Server">
            <p>There are three transport types. Use the one that matches your server:</p>

            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              Option 1: Remote HTTP (recommended)
            </h3>
            <CodeBlock title="Add a remote HTTP server">
{`# Basic syntax
claude mcp add --transport http <name> <url>

# Example: Connect to Notion
claude mcp add --transport http notion https://mcp.notion.com/mcp

# With authentication
claude mcp add --transport http stripe https://mcp.stripe.com \\
  --header "Authorization: Bearer your-token"`}
            </CodeBlock>

            <h3 className="mt-6 text-lg font-semibold text-gray-900">
              Option 2: Local stdio server
            </h3>
            <p>
              Runs as a local process. Ideal for tools needing direct system access.
            </p>
            <CodeBlock title="Add a local stdio server">
{`# Basic syntax
claude mcp add [options] <name> -- <command> [args...]

# Example: Airtable with API key
claude mcp add --transport stdio \\
  --env AIRTABLE_API_KEY=YOUR_KEY \\
  airtable -- npx -y airtable-mcp-server

# Example: Playwright browser automation
claude mcp add --transport stdio \\
  playwright -- npx -y @playwright/mcp@latest`}
            </CodeBlock>
            <p className="text-sm text-gray-500">
              All options (<code className="text-xs">--transport</code>,{" "}
              <code className="text-xs">--env</code>,{" "}
              <code className="text-xs">--scope</code>) must come before the server name.
              The <code className="text-xs">--</code> separates the name from the command.
            </p>

            <h3 className="mt-6 text-lg font-semibold text-gray-900">
              Option 3: SSE (deprecated)
            </h3>
            <CodeBlock>
{`claude mcp add --transport sse <name> <url>`}
            </CodeBlock>
            <p className="text-sm text-gray-500">
              SSE is deprecated. Use HTTP where available.
            </p>
          </Section>

          <Section title="Managing MCP Servers">
            <CodeBlock>
{`# List all configured servers
claude mcp list

# Get details for a specific server
claude mcp get github

# Remove a server
claude mcp remove github

# Check status inside Claude Code
/mcp`}
            </CodeBlock>
          </Section>

          <Section title="MCP Scopes">
            <p>Where the config is stored determines who sees it:</p>

            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Scope</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Flag</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Stored in</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700">Best for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Local</td>
                    <td className="px-4 py-3"><code className="text-xs">--scope local</code></td>
                    <td className="px-4 py-3"><code className="text-xs">~/.claude.json</code></td>
                    <td className="px-4 py-3 text-gray-600">Personal, per-project (default)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Project</td>
                    <td className="px-4 py-3"><code className="text-xs">--scope project</code></td>
                    <td className="px-4 py-3"><code className="text-xs">.mcp.json</code></td>
                    <td className="px-4 py-3 text-gray-600">Team-shared, version controlled</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">User</td>
                    <td className="px-4 py-3"><code className="text-xs">--scope user</code></td>
                    <td className="px-4 py-3"><code className="text-xs">~/.claude.json</code></td>
                    <td className="px-4 py-3 text-gray-600">Cross-project, personal utilities</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm text-gray-500">
              Precedence: local &gt; project &gt; user. Local configs override shared ones.
            </p>
          </Section>

          <Section title="Sharing MCP with Your Team">
            <p>
              Use <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">--scope project</code> to
              create a <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">.mcp.json</code> file
              that you commit to version control:
            </p>
            <CodeBlock title=".mcp.json (committed to repo)">
{`{
  "mcpServers": {
    "api-server": {
      "type": "http",
      "url": "\${API_BASE_URL:-https://api.example.com}/mcp",
      "headers": {
        "Authorization": "Bearer \${API_KEY}"
      }
    }
  }
}`}
            </CodeBlock>
            <p className="text-sm text-gray-500">
              Environment variables like <code className="text-xs">{`\${API_KEY}`}</code> are expanded at runtime.
              Each team member sets their own values locally.
            </p>
          </Section>
        </div>

        {/* ─── RESOURCES ──────────────────────────────────────────── */}
        <div id="resources" className="scroll-mt-8">
          <Section title="Where to Find More">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="https://code.claude.com/docs/en/skills"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                  Skills Documentation
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Official Claude Code skills reference.
                </p>
              </a>
              <a
                href="https://code.claude.com/docs/en/mcp"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                  MCP Documentation
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Official Model Context Protocol reference.
                </p>
              </a>
              <a
                href="https://modelcontextprotocol.io"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                  MCP Protocol Spec
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Open standard specification and SDK.
                </p>
              </a>
              <a
                href="https://agentskills.io"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                  Agent Skills Standard
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Open standard for AI agent skills.
                </p>
              </a>
              <a
                href="https://skillsmp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                  SkillsMP
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  80k+ community skills catalog.
                </p>
              </a>
              <a
                href="https://github.com/modelcontextprotocol/servers"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                  MCP Servers (GitHub)
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Hundreds of community MCP servers.
                </p>
              </a>
            </div>
          </Section>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-gray-200 pt-8 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            &larr; Browse all {94} tools in the directory
          </Link>
        </div>
      </main>
    </div>
  );
}
