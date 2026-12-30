import styles from "./case-study.module.css";

export function BackToWorkLink({ button = false }: { button?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- Native navigation moves focus to the fragment target.
    <a href="/#work" className={button ? "action-link" : styles.back}>
      <span aria-hidden="true">←</span> Back to selected work
    </a>
  );
}
