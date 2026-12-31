import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCard } from "@/components/projects/project-card";
import { HeroBlueprint } from "@/components/ui/hero-blueprint";
import { ActionLink } from "@/components/ui/action-link";
import { CopyEmail } from "@/components/ui/copy-email";
import { profile } from "@/content/profile";
import { demoColdStartNote, projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { pageMetadata } from "@/lib/page-metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  `${profile.displayName} | ${profile.title}`,
  `${profile.fullName} builds full-stack applications focused on backend engineering and applied AI. Explore ${projects.length} project case studies and download his resume.`,
  "/",
);

export default function Home() {
  const [firstName, ...lastName] = profile.displayName.split(" ");
  const featured = projects.filter((project) => project.showcase);
  const additional = projects.filter((project) => !project.showcase);

  return (
    <>
      <div id="top" tabIndex={-1} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader isHome />
      <main id="main-content" className="shell" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={`label ${styles.role}`}>{profile.title}</p>
            <h1 id="hero-title" className={styles.title}>
              <span>{firstName}</span>{" "}
              <span>{lastName.join(" ")}<span className={styles.period} aria-hidden="true">.</span></span>
            </h1>
            <p className={styles.intro}>{profile.intro}</p>
            <div className={styles.actions}>
              <ActionLink href="#work" variant="primary">View selected work</ActionLink>
              <ActionLink href={profile.resume} newTab>View resume (PDF) <span aria-hidden="true">↗</span></ActionLink>
              <a className={styles.heroContact} href="#contact">Get in touch</a>
            </div>
          </div>
          <HeroBlueprint />
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title" tabIndex={-1}>
          <div className={styles.sectionHeading}>
            <h2 id="work-title" className="section-reveal">Selected work</h2>
            <p id="render-startup-note" className={styles.startupNote}>{demoColdStartNote}</p>
          </div>
          <div className={styles.projects}>
            {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <section className={styles.additionalWork} aria-labelledby="additional-work-title">
            <h3 id="additional-work-title">More projects</h3>
            <ul role="list" className={styles.projectList}>
              {additional.map(({ slug, title, description, status, summaryStack, demo }) => (
                <li key={slug} className={styles.projectRow}>
                  <div className={styles.rowTitle}>
                    <h4>
                      <a href={`/projects/${slug}`} aria-label={`Read case study: ${title}`}>
                        {title} <span aria-hidden="true">→</span>
                      </a>
                    </h4>
                    <p className={styles.rowStatus}>{status}</p>
                  </div>
                  <div className={styles.rowDescription}>
                    <p>{description}</p>
                    {summaryStack && <p className={styles.rowStack}>{summaryStack}</p>}
                  </div>
                  {demo && (
                    <div className={styles.rowDemo}>
                      <ActionLink href={demo.url} variant="accent" accessibleLabel={`Live demo: ${title}`} describedBy={`${slug}-access render-startup-note`}>
                        Live demo <span aria-hidden="true">↗</span>
                      </ActionLink>
                      <p id={`${slug}-access`}>{demo.accessSummary}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </section>

        <section id="about" className={`${styles.section} ${styles.detailSection}`} aria-labelledby="about-title" tabIndex={-1}>
          <h2 id="about-title" className={`${styles.sectionTitle} section-reveal`}>About me</h2>
          <div className={styles.prose}>
            <p className={styles.lead}>I’m {profile.fullName}.</p>
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section id="skills" className={styles.section} aria-labelledby="skills-title" tabIndex={-1}>
          <h2 id="skills-title" className={`${styles.sectionTitle} section-reveal`}>Technical skills</h2>
          <div className={styles.skillGrid}>
            {skillGroups.map(({ category, skills }) => (
              <div key={category} className={styles.skillGroup}>
                <h3>{category}</h3>
                <ul role="list" className={styles.skillList}>
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.detailSection}`} aria-labelledby="education-title">
          <h2 id="education-title" className={`${styles.sectionTitle} section-reveal`}>Education</h2>
          <div className={styles.education}>
            <p className={styles.educationDates}>
              {profile.education.startYear}–{profile.education.endYear} · {profile.education.status}
            </p>
            <h3>{profile.education.degree}</h3>
            <p>{profile.education.college}</p>
          </div>
        </section>

        <section id="contact" className={`${styles.section} ${styles.detailSection} ${styles.contact}`} aria-labelledby="contact-title" tabIndex={-1}>
          <h2 id="contact-title" className={`${styles.sectionTitle} section-reveal`}>Contact</h2>
          <div>
            <p className={styles.contactCopy}>I’m interested in entry-level roles in full-stack development, backend engineering, and applied AI.</p>
            <div className={styles.emailActions}>
              <a className={styles.emailLink} href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail email={profile.email} statusClassName={styles.copyStatus} />
            </div>
            <div className={styles.contactLinks}>
              <ActionLink href={profile.resume} download>Download resume (PDF)</ActionLink>
              <ActionLink href={profile.links.linkedin}>LinkedIn <span aria-hidden="true">↗</span></ActionLink>
              <ActionLink href={profile.links.github}>GitHub <span aria-hidden="true">↗</span></ActionLink>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={`shell ${styles.footerInner}`}>
          <small>© {new Date().getUTCFullYear()} {profile.displayName}</small>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
