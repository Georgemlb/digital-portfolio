import { cacheLife } from "next/cache";

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: (ContributionDay | null)[]; // length 7 (Sun..Sat)
}

export interface GitHubContributionsData {
  username: string;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
  weeks: ContributionWeek[];
  monthLabels: { label: string; weekIndex: number }[];
  isFallback: boolean;
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function extractAttr(tag: string, attr: string): string | null {
  const match = tag.match(new RegExp(`${attr}="([^"]*)"`, "i"));
  return match ? match[1] : null;
}

function buildWeeksAndMetrics(days: ContributionDay[]): {
  weeks: ContributionWeek[];
  monthLabels: { label: string; weekIndex: number }[];
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
} {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

  let activeDays = 0;
  let longestStreak = 0;
  let runningStreak = 0;

  for (const day of sorted) {
    if (day.count > 0) {
      activeDays++;
      runningStreak++;
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
      }
    } else {
      runningStreak = 0;
    }
  }

  // Allow today to have 0 commits if yesterday was active
  let currentStreak = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (sorted[i].count > 0) {
      currentStreak++;
    } else if (i === sorted.length - 1) {
      continue;
    } else {
      break;
    }
  }

  const weeks: ContributionWeek[] = [];
  let currentWeek: (ContributionDay | null)[] = Array(7).fill(null);

  for (const day of sorted) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 && currentWeek.some((d) => d !== null)) {
      weeks.push({ days: currentWeek });
      currentWeek = Array(7).fill(null);
    }
    currentWeek[weekday] = day;
  }

  if (currentWeek.some((d) => d !== null)) {
    weeks.push({ days: currentWeek });
  }

  const monthLabels: { label: string; weekIndex: number }[] = [];
  let lastMonth = -1;
  let lastWeekIndex = -4;

  weeks.forEach((week, weekIndex) => {
    const firstValid = week.days.find((d): d is ContributionDay => d !== null);
    if (!firstValid) return;

    const month = new Date(`${firstValid.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth) {
      if (weekIndex - lastWeekIndex >= 3) {
        monthLabels.push({ label: MONTH_NAMES[month], weekIndex });
        lastWeekIndex = weekIndex;
      }
      lastMonth = month;
    }
  });

  return {
    weeks,
    monthLabels,
    currentStreak,
    longestStreak,
    activeDays,
  };
}

function buildFallbackData(username: string): GitHubContributionsData {
  const days: ContributionDay[] = [];
  const end = new Date("2026-12-09T00:00:00Z");

  for (let i = 363; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(end.getUTCDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    });
  }

  const built = buildWeeksAndMetrics(days);
  return {
    username,
    totalContributions: 0,
    ...built,
    isFallback: true,
  };
}

export async function getGitHubContributions(
  username: string
): Promise<GitHubContributionsData> {
  "use cache";
  cacheLife("hours");

  try {
    const response = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          "User-Agent": "digital-portfolio-nextjs",
          Accept: "text/html",
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) {
      return buildFallbackData(username);
    }

    const html = await response.text();

    // Parse tooltip text keyed by day cell id
    const tooltipCounts = new Map<string, number>();
    const tooltipRegex =
      /<tool-tip[^>]*for="(contribution-day-component-[^"]+)"[^>]*>([^<]*)<\/tool-tip>/gi;
    let tipMatch: RegExpExecArray | null;

    while ((tipMatch = tooltipRegex.exec(html)) !== null) {
      const id = tipMatch[1];
      const text = tipMatch[2].trim();
      const countMatch = text.match(/(\d+)\s+contribution/i);
      tooltipCounts.set(id, countMatch ? Number(countMatch[1]) : 0);
    }

    // Parse contribution calendar day cells (attribute-order independent)
    const days: ContributionDay[] = [];
    const tdRegex = /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi;
    let tdMatch: RegExpExecArray | null;

    while ((tdMatch = tdRegex.exec(html)) !== null) {
      const tag = tdMatch[0];
      const date = extractAttr(tag, "data-date");
      const id = extractAttr(tag, "id");
      const levelRaw = extractAttr(tag, "data-level");

      if (!date || levelRaw === null) continue;

      const parsedLevel = Math.max(0, Math.min(4, Number(levelRaw))) as
        | 0
        | 1
        | 2
        | 3
        | 4;
      const count = id && tooltipCounts.has(id) ? (tooltipCounts.get(id) ?? 0) : 0;

      days.push({
        date,
        count,
        level: parsedLevel,
      });
    }

    if (days.length === 0) {
      return buildFallbackData(username);
    }

    const headingMatch = html.match(
      /<h2[^>]*id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/i
    );
    const totalMatch = headingMatch?.[1]?.match(/([\d,]+)\s+contribution/i);
    const parsedTotal = totalMatch
      ? Number(totalMatch[1].replace(/,/g, ""))
      : days.reduce((sum, d) => sum + d.count, 0);

    const built = buildWeeksAndMetrics(days);

    return {
      username,
      totalContributions: parsedTotal,
      ...built,
      isFallback: false,
    };
  } catch {
    return buildFallbackData(username);
  }
}
