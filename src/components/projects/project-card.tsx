import { ActionLink } from "@/components/ui/action-link";
import type { Project } from "@/content/projects";
import { ProjectScreenshot } from "./project-screenshot";
import styles from "./project-card.module.css";

export function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, artwork, status, showcase, stack, features, source, repository, demo } = project;
  const flagship = showcase === "flagship";
  const image = project.image ?? project.caseStudy.gallery?.[0];
  const imageSizes = flagship
    ? "(max-width: 42rem) 92vw, (max-width: 82rem) 51vw, 664px"
    : "(max-width: 42rem) 92vw, (max-width: 58rem) 39vw, (max-width: 82rem) 30vw, 384px";

  return (
    <article className={`${styles.card} ${flagship ? styles.flagship : ""}`}>
      <div className={styles.copy}>
        <p className={`label ${styles.category}`}>{category}</p>
        <h3>{title}</h3>
        <p className={styles.description}>{description}</p>
        {features?.length ? (
          <ul className={styles.features}>
            {features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        ) : null}
        {stack ? (
          <ul className={styles.stack} aria-label="Technology stack" role="list">
            {stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        ) : (
          <p className={styles.stack}>Technology stack not disclosed</p>
        )}
        <div className={styles.projectFooter}>
          <p className={styles.status}>{status}{source === "private" && " · Private source"}</p>
          {/* Native navigation opts into the browser's cross-document view transition. */}
          <a
            className={styles.caseLink}
            href={`/projects/${project.slug}`}
            aria-label={`Read case study: ${title}`}
          >
            Read case study <span aria-hidden="true">→</span>
          </a>
          {repository && (
            <ActionLink href={repository} accessibleLabel={`View source for ${title} on GitHub`}>
              View source <span aria-hidden="true">↗</span>
            </ActionLink>
          )}
          {!demo && <p className={styles.demoNote}>No public demo linked.</p>}
        </div>
      </div>
      {image ? (
        <div className={styles.artwork}>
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
