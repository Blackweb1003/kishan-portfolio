import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCard } from "@/components/projects/project-card";
import { HeroBlueprint } from "@/components/ui/hero-blueprint";
import { ActionLink } from "@/components/ui/action-link";
import { CopyEmail } from "@/components/ui/copy-email";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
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
              <ActionLink href="#contact">Get in touch</ActionLink>
              <ActionLink href={profile.resume} newTab>View resume (PDF) <span aria-hidden="true">↗</span></ActionLink>
            </div>
          </div>
          <HeroBlueprint />
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title" tabIndex={-1}>
          <div className={styles.sectionHeading}>
            <h2 id="work-title" className="section-reveal">Selected work</h2>
          </div>
          <div className={styles.projects}>
            {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <section className={styles.additionalWork} aria-labelledby="additional-work-title">
            <h3 id="additional-work-title">More projects</h3>
            <ul role="list" className={styles.projectList}>
              {additional.map(({ slug, title, description }) => (
                <li key={slug}>
                  <h4>
                    <a href={`/projects/${slug}`} aria-label={`Read case study: ${title}`}>
                      {title} <span aria-hidden="true">→</span>
                    </a>
                  </h4>
                  <p>{description}</p>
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
            <h3>{profile.education.degree}</h3>
            <p>{profile.education.college}</p>
            <p className={styles.educationDates}>
              {profile.education.startYear}–{profile.education.endYear} · {profile.education.status}
            </p>
          </div>
        </section>

        <section id="contact" className={`${styles.section} ${styles.detailSection}`} aria-labelledby="contact-title" tabIndex={-1}>
          <h2 id="contact-title" className={`${styles.sectionTitle} section-reveal`}>Contact</h2>
          <div>
            <p className={styles.contactCopy}>If you’re hiring for an entry-level role in full-stack development, backend engineering, or applied AI, email me with the role and a link to the job description.</p>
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
