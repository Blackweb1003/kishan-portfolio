import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCard } from "@/components/projects/project-card";
import { ActionLink } from "@/components/ui/action-link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className="shell" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={`label ${styles.role}`}>Full-stack developer</p>
            <h1 id="hero-title" className={styles.title}>
              <span>Kishan</span>{" "}
              <span>Malkam<span className={styles.period} aria-hidden="true">.</span></span>
            </h1>
            <p className={styles.intro}>
              I build web applications with a focus on backend engineering and applied AI.
            </p>
            <div className={styles.actions}>
              <ActionLink href="#work" variant="primary">View selected work</ActionLink>
              <ActionLink href="#about">About me</ActionLink>
            </div>
          </div>
          <div className={styles.blueprint} aria-hidden="true">
            <div className={styles.assembly}>
              <span className={styles.layer} />
              <span className={styles.layer} />
              <span className={styles.layer}>
                <span className={styles.tile} />
                <span className={styles.tile} />
                <span className={styles.tile} />
              </span>
            </div>
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionHeading}>
            <h2 id="work-title">Selected work</h2>
            <p>Project copy is provisional. Illustrations are concepts, not screenshots.</p>
          </div>
          <div className={styles.projects}>
            <ProjectCard
              title="DentDesk"
              category="Dental clinic software"
              description="Multi-tenant software for dental clinic management."
              artwork="clinic"
              status="Under development"
            />
            <ProjectCard
              title="Smart Resume Analyzer"
              category="Applied AI"
              description="A tool for matching resumes to job descriptions using natural language processing."
              artwork="document"
            />
            <ProjectCard
              title="MERZADO"
              category="B2B software"
              description="An application for handling requests for quotes between businesses."
              artwork="exchange"
            />
          </div>
        </section>

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <div>
            <p>
              I studied Artificial Intelligence &amp; Data Science at D.Y. Patil Institute of Technology, Pimpri, Pune.
            </p>
            <a href="https://www.linkedin.com/in/kishan-malkam-a3a361298">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
