import { profile } from "@/content/profile";
import { ActiveSection } from "./active-section";
import styles from "./site-header.module.css";

const sections = [
  { id: "work", title: "Work" },
  { id: "about", title: "About" },
  { id: "skills", title: "Skills" },
  { id: "contact", title: "Contact" },
];

export function SiteHeader({
  isHome = false,
  isProject = false,
}: {
  isHome?: boolean;
  isProject?: boolean;
}) {
  const homePath = isHome ? "" : "/";

  return (
    <header className={styles.header}>
      <div className={`shell ${styles.inner}`}>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native links allow cross-document view transitions. */}
        <a
          href="/"
          className={styles.brand}
          aria-current={isHome ? "page" : undefined}
        >
          <span aria-hidden="true" className={styles.mark}>KM</span>
          <span>{profile.displayName}<span className="sr-only">, home</span></span>
        </a>
        <nav className={styles.nav} aria-label="Primary" data-section-nav={isHome ? "" : undefined}>
          {sections.map(({ id, title }) => (
            <a key={id} href={`${homePath}#${id}`} aria-current={isProject && id === "work" ? "location" : undefined}>
              {title}
            </a>
          ))}
        </nav>
        <a className={styles.profile} href={profile.links.github}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
      {isHome && <ActiveSection />}
    </header>
  );
}
