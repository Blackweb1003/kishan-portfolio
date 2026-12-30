import Link from "next/link";
import { profile } from "@/content/profile";
import styles from "./site-header.module.css";

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const homePath = isHome ? "" : "/";

  return (
    <header id="top" className={styles.header} tabIndex={-1}>
      <div className={`shell ${styles.inner}`}>
        <Link
          href="/"
          prefetch={false}
          className={styles.brand}
          aria-label={`${profile.displayName}, home`}
          aria-current={isHome ? "page" : undefined}
        >
          <span aria-hidden="true" className={styles.mark}>KM</span>
          <span>{profile.displayName}</span>
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <a href={`${homePath}#work`}>Work</a>
          <a href={`${homePath}#about`}>About</a>
          <a href={`${homePath}#skills`}>Skills</a>
          <a href={`${homePath}#contact`}>Contact</a>
        </nav>
        <a className={styles.profile} href={profile.links.github}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
