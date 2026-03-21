import { tools, getUniqueRepos } from "@/data/tools";
import { fetchAllStats } from "@/lib/github";
import ToolGrid from "@/components/ToolGrid";

export const revalidate = 86400; // ISR: revalidate every 24 hours

export default async function Home() {
  const repos = getUniqueRepos(tools);
  const stats = await fetchAllStats(repos);

  return <ToolGrid tools={tools} stats={stats} />;
}
