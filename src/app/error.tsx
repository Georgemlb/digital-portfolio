"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
      <section className="bento-card w-full rounded-3xl p-8 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          500 // Unexpected Error
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">
          Something went wrong rendering this page.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          You can try reloading this view or return to the portfolio home page.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-vivid px-4 py-2.5 text-sm font-semibold text-[#14110f] transition-opacity hover:opacity-90"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-subtle bg-card-elevated px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-subtle-strong"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
