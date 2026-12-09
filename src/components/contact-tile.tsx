"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Copy, FileDown, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ContactTile() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bento-card flex h-full scroll-mt-24 flex-col justify-between rounded-3xl p-6"
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          04 // Let&apos;s Connect
        </span>
        <h2
          id="contact-heading"
          className="mt-2 text-2xl font-semibold tracking-tight text-fg"
        >
          Ready to build something reliable together?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Reach out directly for full-stack software engineering roles,
          internships, or technical collaborations.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex flex-wrap gap-2.5">
          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-vivid px-4 py-2.5 text-sm font-semibold text-[#14110f] transition-opacity hover:opacity-90"
          >
            {copied ? (
              <>
                <Check className="size-4" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="size-4" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </motion.button>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-subtle bg-card-elevated px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-subtle-strong"
          >
            <Mail className="size-4" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-subtle bg-card-elevated px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-subtle-strong"
          >
            <FileDown className="size-4" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>

        <p aria-live="polite" className="sr-only">
          {copied ? `Copied ${profile.email} to clipboard.` : ""}
        </p>

        <div className="grid grid-cols-2 gap-2 pt-2">
          {profile.socials.map((social) => {
            const isMailto = social.href.startsWith("mailto:");
            return (
              <a
                key={social.label}
                href={social.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                className="group flex items-center justify-between rounded-xl border border-subtle bg-card-elevated/60 px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-subtle-strong hover:text-fg"
              >
                <span className="truncate">{social.label}</span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
