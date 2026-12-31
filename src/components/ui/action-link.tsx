import type { ReactNode } from "react";

type ActionLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "accent" | "secondary";
  accessibleLabel?: string;
  describedBy?: string;
  download?: boolean;
  newTab?: boolean;
};

export function ActionLink({ children, href, variant = "secondary", accessibleLabel, describedBy, download, newTab }: ActionLinkProps) {
  const className = variant === "secondary" ? "action-link" : `action-link action-link--${variant}`;

  return (
    <a
      className={className}
      href={href}
      aria-label={accessibleLabel}
      aria-describedby={describedBy}
      download={download}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener" : undefined}
    >
      {children}
      {newTab && <span className="sr-only">, opens in a new tab</span>}
      {variant === "primary" && <span className="action-link__arrow" aria-hidden="true">↓</span>}
    </a>
  );
}
