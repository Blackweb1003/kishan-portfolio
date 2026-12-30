import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCard } from "@/components/projects/project-card";
import { ActionLink } from "@/components/ui/action-link";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import styles from "./page.module.css";

export default function Home() {
  const [firstName, ...lastName] = profile.displayName.split(" ");

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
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

        <section id="work" className={styles.work} aria-labelledby="work-title" tabIndex={-1}>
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

        <section id="about" className={`${styles.section} ${styles.detailSection}`} aria-labelledby="about-title" tabIndex={-1}>
          <h2 id="about-title" className={styles.sectionTitle}>About me</h2>
          <div className={styles.prose}>
            <p className={styles.lead}>I’m {profile.fullName}.</p>
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section id="skills" className={styles.section} aria-labelledby="skills-title" tabIndex={-1}>
          <h2 id="skills-title" className={styles.sectionTitle}>Technical skills</h2>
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
          <h2 id="education-title" className={styles.sectionTitle}>Education</h2>
          <div className={styles.education}>
            <h3>{profile.education.degree}</h3>
            <p>{profile.education.college}</p>
            <p className={styles.educationDates}>
              {profile.education.startYear}–{profile.education.endYear} · {profile.education.status}
            </p>
          </div>
        </section>

        <section id="contact" className={`${styles.section} ${styles.detailSection}`} aria-labelledby="contact-title" tabIndex={-1}>
          <h2 id="contact-title" className={styles.sectionTitle}>Contact</h2>
          <div>
            <p className={styles.contactCopy}>For recruiting inquiries or technical conversations, reach out on LinkedIn.</p>
            <div className={styles.contactLinks}>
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
