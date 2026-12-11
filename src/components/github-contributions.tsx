import { profile } from "@/data/portfolio";
import { getGitHubContributions } from "@/lib/github-contributions";
import { GitHubContributionsCard } from "@/components/github-contributions-card";

function extractGitHubUsername(): string {
  const githubSocial = profile.socials.find(
    (s) => s.label.toLowerCase() === "github"
  );
  if (!githubSocial) return "Georgemlb";
  const fromHref = githubSocial.href.split("/").filter(Boolean).pop();
  return fromHref || "Georgemlb";
}

export async function GitHubContributions() {
  const username = extractGitHubUsername();
  const data = await getGitHubContributions(username);

  return <GitHubContributionsCard data={data} />;
}

export function GitHubContributionsSkeleton() {
  return (
    <section
      aria-label="Loading GitHub contribution graph"
      className="bento-card rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="h-3 w-36 animate-pulse rounded bg-card-elevated" />
          <div className="h-6 w-48 animate-pulse rounded bg-card-elevated" />
          <div className="h-4 w-56 animate-pulse rounded bg-card-elevated" />
        </div>
        <div className="h-9 w-36 animate-pulse rounded-xl bg-card-elevated" />
      </div>
      <div className="mt-5 h-36 animate-pulse rounded-2xl border border-subtle bg-card-elevated/60" />
    </section>
  );
}
