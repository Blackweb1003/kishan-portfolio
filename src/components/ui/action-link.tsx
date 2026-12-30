import type { ReactNode } from "react";

type ActionLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  accessibleLabel?: string;
};

export function ActionLink({ children, href, variant = "secondary", accessibleLabel }: ActionLinkProps) {
  const className = variant === "primary" ? "action-link action-link--primary" : "action-link";

  return (
    <a className={className} href={href} aria-label={accessibleLabel}>
      {children}
      {variant === "primary" && <span className="action-link__arrow" aria-hidden="true">↓</span>}
    </a>
  );
}
