import Link from "next/link";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`shell ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Kishan Malkam, home">
          <span aria-hidden="true" className={styles.mark}>KM</span>
          <span className={styles.name}>Kishan Malkam</span>
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#about">About</a>
        </nav>
        <a className={styles.profile} href="https://github.com/Blackweb1003">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
