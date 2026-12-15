import { cn } from "@/lib/utils";

/**
 * The Evision mark: an E built from three terraces that lengthen toward the
 * ground, with a lamp lit on the top step. Ink follows `currentColor`; the lamp
 * uses the `--lamp` token so it reads in both themes.
 * Keep in sync with public/icon.svg (same geometry, 48 grid).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <g fill="currentColor">
        <rect x="9" y="9" width="7" height="30" rx="2" />
        <rect x="9" y="9" width="17" height="7" rx="2" />
        <rect x="9" y="20.5" width="23" height="7" rx="2" />
        <rect x="9" y="32" width="30" height="7" rx="2" />
      </g>
      <circle cx="33.5" cy="12.5" r="3.5" fill="var(--lamp, #F3B25E)" />
    </svg>
  );
}

/** Mark + wordmark. The wordmark is live text so it stays sharp and themable. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-foreground", className)}>
      <LogoMark className="size-9" />
      <span className="font-display text-[1.375rem] font-semibold leading-none tracking-[-0.03em]">
        Evision
        <span className="ms-1 text-muted-foreground">IT</span>
      </span>
    </span>
  );
}
