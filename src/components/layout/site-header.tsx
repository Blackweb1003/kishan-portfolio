import Link from "next/link";
import { profile } from "@/content/profile";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header id="top" className={styles.header} tabIndex={-1}>
      <div className={`shell ${styles.inner}`}>
        <Link
          href="/"
          prefetch={false}
          className={styles.brand}
          aria-label={`${profile.displayName}, home`}
          aria-current="page"
        >
          <span aria-hidden="true" className={styles.mark}>KM</span>
          <span>{profile.displayName}</span>
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className={styles.profile} href={profile.links.github}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
