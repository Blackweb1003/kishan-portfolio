import { SiteHeader } from "@/components/layout/site-header";
import { BackToWorkLink } from "@/components/projects/back-to-work-link";
import styles from "@/components/projects/case-study.module.css";
import { profile } from "@/content/profile";

export const metadata = { title: `Page not found | ${profile.displayName}` };

export default function NotFound() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className={`shell ${styles.notFound}`}>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.summary}>That address doesn’t point to a page here. Browse selected work to find the available case studies.</p>
        <BackToWorkLink button />
      </main>
    </>
  );
}
