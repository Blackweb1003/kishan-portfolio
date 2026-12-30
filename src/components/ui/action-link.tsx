import type { ReactNode } from "react";

type ActionLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  accessibleLabel?: string;
  download?: boolean;
  newTab?: boolean;
};

export function ActionLink({ children, href, variant = "secondary", accessibleLabel, download, newTab }: ActionLinkProps) {
  const className = variant === "primary" ? "action-link action-link--primary" : "action-link";

  return (
    <a
      className={className}
      href={href}
      aria-label={accessibleLabel}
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
