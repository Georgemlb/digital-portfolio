import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested portfolio page could not be found.",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
      <section className="bento-card w-full rounded-3xl p-8 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          404 // Route Not Found
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">
          This page does not exist.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          The URL you requested could not be found. Return to the portfolio home
          page to browse featured engineering projects, stack details, and
          experience.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-vivid px-4 py-2.5 text-sm font-semibold text-[#14110f] transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
