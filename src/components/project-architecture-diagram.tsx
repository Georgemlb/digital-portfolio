interface ProjectArchitectureDiagramProps {
  slug: string;
  variant?: "compact" | "detailed";
}

function DdnDiagram({ detailed }: { detailed: boolean }) {
  return (
    <svg
      viewBox="0 0 640 200"
      className="h-auto w-full"
      role="img"
      aria-label="DDN Record System architecture: Public storefront and Fortify-authenticated counter connect to Laravel 13, Inertia v3, and Vue 3 handling 7 service lines, GCash and flight deposit ledgers, and daily settlements, backed by Neon PostgreSQL and nightly pg_dump backups."
    >
      <defs>
        <radialGradient id="ddn-core-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--accent-vivid)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent-vivid)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle Core Glow */}
      <circle cx="310" cy="100" r="96" fill="url(#ddn-core-glow)" />

      {/* Connection Base Lines */}
      <path
        d="M 155 62 L 195 62 L 195 138 L 155 138"
        stroke="var(--subtle-strong)"
        strokeWidth="1.75"
        fill="none"
      />
      <path
        d="M 195 100 L 218 100 M 396 62 L 408 62 M 396 140 L 408 140"
        stroke="var(--subtle-strong)"
        strokeWidth="1.75"
        fill="none"
      />

      {/* Animated Data-Flow Overlay */}
      <path
        d="M 155 138 L 195 138 L 195 100 L 218 100"
        stroke="var(--accent-vivid)"
        strokeWidth="1.75"
        fill="none"
        className="diagram-flow-line"
      />
      <path
        d="M 396 100 L 408 100"
        stroke="var(--accent-vivid)"
        strokeWidth="1.75"
        fill="none"
        className="diagram-flow-line"
      />
      <polygon points="215,96 223,100 215,104" fill="var(--accent-vivid)" />
      <polygon points="403,58 411,62 403,66" fill="var(--accent-vivid)" />
      <polygon points="403,136 411,140 403,144" fill="var(--accent-vivid)" />

      {/* Node 1A: Public Storefront */}
      <rect
        x="12"
        y="28"
        width="143"
        height="64"
        rx="12"
        fill="var(--card)"
        stroke="var(--subtle-strong)"
        strokeWidth="1.25"
      />
      <text x="24" y="52" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        PUBLIC /
      </text>
      <text x="24" y="72" fill="var(--fg)" fontSize="12" fontWeight="600">
        Storefront
      </text>

      {/* Node 1B: Counter Staff */}
      <rect
        x="12"
        y="108"
        width="143"
        height="64"
        rx="12"
        fill="var(--card)"
        stroke="var(--accent-vivid)"
        strokeWidth="1.5"
      />
      <text x="24" y="132" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        FORTIFY AUTH
      </text>
      <text x="24" y="152" fill="var(--fg)" fontSize="12" fontWeight="600">
        Counter &amp; Admin
      </text>

      {/* Node 2: Monolith Core */}
      <rect
        x="224"
        y="28"
        width="172"
        height="144"
        rx="14"
        fill="var(--card)"
        stroke="var(--subtle-strong)"
        strokeWidth="1.5"
      />
      <line
        x1="224"
        y1="30"
        x2="396"
        y2="30"
        stroke="var(--accent-vivid)"
        strokeWidth="3"
      />
      <text x="240" y="55" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        TYPED MONOLITH
      </text>
      <text x="240" y="76" fill="var(--fg)" fontSize="13" fontWeight="700">
        Laravel 13 + Vue 3
      </text>
      <text x="240" y="96" fill="var(--muted)" fontSize="11">
        Inertia v3 &amp; Wayfinder
      </text>
      <rect
        x="240"
        y="110"
        width="140"
        height="22"
        rx="6"
        fill="var(--card-elevated)"
      />
      <text x="248" y="125" fill="var(--fg)" fontSize="10" fontFamily="var(--font-mono)">
        7 Service Lines · TRX
      </text>
      <rect
        x="240"
        y="138"
        width="140"
        height="22"
        rx="6"
        fill="var(--card-elevated)"
      />
      <text x="248" y="153" fill="var(--fg)" fontSize="10" fontFamily="var(--font-mono)">
        ddn:verify-balances
      </text>

      {/* Node 3: Ledgers & Storage */}
      <rect
        x="412"
        y="28"
        width="216"
        height="68"
        rx="12"
        fill="var(--card)"
        stroke="var(--subtle-strong)"
        strokeWidth="1.25"
      />
      <text x="426" y="50" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        MULTI-LEDGER
      </text>
      <text x="426" y="70" fill="var(--fg)" fontSize="12" fontWeight="600">
        GCash · Flight · Settlements
      </text>
      {detailed && (
        <text x="426" y="86" fill="var(--muted)" fontSize="10">
          203 Pest Tests · PHPStan L7
        </text>
      )}

      <rect
        x="412"
        y="108"
        width="216"
        height="64"
        rx="12"
        fill="var(--card)"
        stroke="var(--subtle-strong)"
        strokeWidth="1.25"
      />
      <text x="426" y="130" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        PERSISTENCE
      </text>
      <text x="426" y="150" fill="var(--fg)" fontSize="12" fontWeight="600">
        Neon PostgreSQL + pg_dump
      </text>
    </svg>
  );
}

function AimGcfDiagram({ detailed }: { detailed: boolean }) {
  return (
    <svg
      viewBox="0 0 640 200"
      className="h-auto w-full"
      role="img"
      aria-label="AIM GCF Portal architecture: ADDU Google OAuth authenticates university accounts into a 4-step student grant application workflow and role-scoped workspaces for Students, Staff, Evaluators, and Admins on Laravel, Inertia.js, and Vue 3."
    >
      <defs>
        <radialGradient id="aim-core-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--accent-vivid)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent-vivid)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="307" cy="100" r="96" fill="url(#aim-core-glow)" />

      {/* Connection Base & Animated Flow */}
      <path
        d="M 164 100 L 204 100 M 404 100 L 444 100"
        stroke="var(--subtle-strong)"
        strokeWidth="1.75"
        fill="none"
      />
      <path
        d="M 164 100 L 204 100 M 404 100 L 444 100"
        stroke="var(--accent-vivid)"
        strokeWidth="1.75"
        fill="none"
        className="diagram-flow-line"
      />
      <polygon points="200,96 208,100 200,104" fill="var(--accent-vivid)" />
      <polygon points="440,96 448,100 440,104" fill="var(--accent-vivid)" />

      {/* Node 1: ADDU Auth */}
      <rect
        x="12"
        y="36"
        width="152"
        height="128"
        rx="14"
        fill="var(--card)"
        stroke="var(--accent-vivid)"
        strokeWidth="1.5"
      />
      <text x="26" y="64" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        GATEWAY
      </text>
      <text x="26" y="86" fill="var(--fg)" fontSize="13" fontWeight="700">
        ADDU Google
      </text>
      <text x="26" y="104" fill="var(--fg)" fontSize="13" fontWeight="700">
        OAuth
      </text>
      <text x="26" y="132" fill="var(--muted)" fontSize="10" fontFamily="var(--font-mono)">
        Domain-restricted
      </text>
      <text x="26" y="146" fill="var(--muted)" fontSize="10" fontFamily="var(--font-mono)">
        No public signup
      </text>

      {/* Node 2: 4-Step Application Flow */}
      <rect
        x="210"
        y="28"
        width="194"
        height="144"
        rx="14"
        fill="var(--card)"
        stroke="var(--subtle-strong)"
        strokeWidth="1.5"
      />
      <line
        x1="210"
        y1="30"
        x2="404"
        y2="30"
        stroke="var(--accent-vivid)"
        strokeWidth="3"
      />
      <text x="226" y="55" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        LARAVEL + INERTIA + VUE 3
      </text>
      <text x="226" y="76" fill="var(--fg)" fontSize="13" fontWeight="700">
        4-Step Grant Flow
      </text>
      <rect
        x="226"
        y="92"
        width="162"
        height="22"
        rx="6"
        fill="var(--card-elevated)"
      />
      <text x="234" y="107" fill="var(--fg)" fontSize="10" fontFamily="var(--font-mono)">
        1. Auth  2. Docs (LOI/NOA)
      </text>
      <rect
        x="226"
        y="122"
        width="162"
        height="22"
        rx="6"
        fill="var(--card-elevated)"
      />
      <text x="234" y="137" fill="var(--fg)" fontSize="10" fontFamily="var(--font-mono)">
        3. Review  4. Live Status
      </text>
      {detailed && (
        <text x="226" y="160" fill="var(--muted)" fontSize="10">
          gcf.arisenlab.org
        </text>
      )}

      {/* Node 3: Role Workspaces */}
      <rect
        x="450"
        y="28"
        width="178"
        height="144"
        rx="14"
        fill="var(--card)"
        stroke="var(--subtle-strong)"
        strokeWidth="1.25"
      />
      <text x="466" y="55" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
        ROLE WORKSPACES
      </text>
      <text x="466" y="80" fill="var(--fg)" fontSize="12" fontWeight="600">
        • Student Tracking
      </text>
      <text x="466" y="102" fill="var(--fg)" fontSize="12" fontWeight="600">
        • Staff Oversight
      </text>
      <text x="466" y="124" fill="var(--fg)" fontSize="12" fontWeight="600">
        • Peer Evaluators
      </text>
      <text x="466" y="146" fill="var(--fg)" fontSize="12" fontWeight="600">
        • Admin Buckets
      </text>
    </svg>
  );
}

const RUNTIME_BADGE: Record<string, string> = {
  "ddn-record-system": "Render SG · Neon PG",
  "aim-gcf-portal": "ADDU OAuth · Live",
};

export function ProjectArchitectureDiagram({
  slug,
  variant = "compact",
}: ProjectArchitectureDiagramProps) {
  const detailed = variant === "detailed";
  const content =
    slug === "ddn-record-system" ? (
      <DdnDiagram detailed={detailed} />
    ) : slug === "aim-gcf-portal" ? (
      <AimGcfDiagram detailed={detailed} />
    ) : null;

  if (!content) return null;

  const badge = RUNTIME_BADGE[slug];

  return (
    <div
      className={`diagram-blueprint-bg rounded-2xl border border-subtle bg-card-elevated/55 ${
        detailed ? "p-4 sm:p-5" : "p-3"
      }`}
    >
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
          <span className="size-1.5 rounded-full bg-accent-vivid" aria-hidden="true" />
          Architecture Blueprint
        </span>
        {badge && (
          <span className="rounded-md border border-subtle bg-card/90 px-2 py-0.5 font-mono text-[10px] text-muted">
            {badge}
          </span>
        )}
      </div>
      {content}
    </div>
  );
}
