import { ActionLink } from "@/components/ui/action-link";
import type { Project } from "@/content/projects";
import { ProjectScreenshot } from "./project-screenshot";
import styles from "./project-card.module.css";

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, category, description, artwork, status, showcase, summaryStack, features, source, repository, demo } = project;
  const flagship = showcase === "flagship";
  const image = project.image ?? project.caseStudy.gallery?.[0];
  const imageSizes = flagship
    ? "(max-width: 42rem) calc(100vw - 2.5rem), (max-width: 82rem) 50vw, 656px"
    : "(max-width: 29.4rem) calc(100vw - 4rem), (max-width: 42rem) calc(91.5vw - 1.5rem), (max-width: 62rem) calc(45.75vw - 1.95rem), (max-width: 82rem) calc(30.5vw - 2.4rem), 356px";
  const accessId = `${slug}-access`;

  return (
    <article className={`${styles.card} ${flagship ? styles.flagship : ""} content-reveal`}>
      <div className={styles.copy}>
        <p className={`label ${styles.category}`}>{category}</p>
        <h3>{title}</h3>
        <p className={styles.description}>{description}</p>
        {flagship && features?.map((feature) => (
          <p className={styles.feature} key={feature}>{feature}</p>
        ))}
        {summaryStack && <p className={styles.stack}>{summaryStack}</p>}
        <div className={styles.projectFooter}>
          <p className={styles.status} id={demo ? accessId : undefined}>
            {demo?.accessSummary ?? `${status}${source === "private" ? " · Private source" : ""}`}
          </p>
          <div className={styles.actions}>
            <a className={styles.caseLink} href={`/projects/${slug}`} aria-label={`Read case study: ${title}`}>
              Case study <span aria-hidden="true">→</span>
            </a>
            {demo ? (
              <ActionLink href={demo.url} variant="accent" accessibleLabel={`Live demo: ${title}`} describedBy={`${accessId} render-startup-note`}>
                Live demo <span aria-hidden="true">↗</span>
              </ActionLink>
            ) : repository && (
              <ActionLink href={repository} accessibleLabel={`View source for ${title} on GitHub`}>
                View source <span aria-hidden="true">↗</span>
              </ActionLink>
            )}
          </div>
        </div>
      </div>
      {image ? (
        <div className={`${styles.artwork} ${styles.capture}`}>
          <ProjectScreenshot src={image.src} alt={image.alt} className={styles.preview} sizes={imageSizes} />
        </div>
      ) : artwork && (
        <figure className={`${styles.artwork} ${styles[artwork]}`}>
          <div className={styles.motif} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <figcaption className={styles.conceptLabel}>Concept illustration</figcaption>
        </figure>
      )}
    </article>
  );
}
