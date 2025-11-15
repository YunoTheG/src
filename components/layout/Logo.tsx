import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("animated-logo", className)}
    >
      <path d="M12 2L2 12l10 10 10-10L12 2zM8.5 12.5l-2-2h7l-2 4h3l-4 4-1-2-1 2-4-4h3l2-4z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.032 10.957L12 3.844l7.968 7.113L12 18.156l-7.968-7.199zM12 2L2 12l10 10 10-10L12 2zM9.53 15.55l-1.003-2.008H5.02l4.01 4.01 1.002-2.004-1.002-2.006h3.007l2.005-4.01h-7.017l2.004 4.01h-2.5zm-1.003-2.008l.501-1.002h4.944l.502 1.002h-5.947z"
      />
    </svg>
  );
}
