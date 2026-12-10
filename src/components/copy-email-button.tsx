"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Copy } from "lucide-react";
import { profile } from "@/data/portfolio";

interface CopyEmailButtonProps {
  label?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function CopyEmailButton({
  label = "Copy Email",
  variant = "secondary",
  className = "",
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      timerRef.current = null;
    }, 2200);
  };

  const baseStyles =
    variant === "primary"
      ? "bg-accent-vivid text-[#14110f] font-semibold hover:opacity-90"
      : "border border-subtle bg-card-elevated text-fg font-medium hover:border-subtle-strong";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-colors ${baseStyles} ${className}`}
      >
        {status === "copied" ? (
          <>
            <Check
              className={`size-4 ${variant === "primary" ? "text-[#14110f]" : "text-accent"}`}
              aria-hidden="true"
            />
            <span>Email Copied</span>
          </>
        ) : status === "error" ? (
          <>
            <AlertCircle className="size-4" aria-hidden="true" />
            <span>Copy Unavailable</span>
          </>
        ) : (
          <>
            <Copy className="size-4" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied"
          ? `Copied ${profile.email} to clipboard.`
          : status === "error"
            ? `Clipboard unavailable. Email address is ${profile.email}.`
            : ""}
      </span>
    </>
  );
}
