import { ActionLink } from "@/components/ui/action-link";
import type { Project } from "@/content/projects";
import { ProjectScreenshot } from "./project-screenshot";
import styles from "./project-card.module.css";

export function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, artwork, status, featured, stack, features, source, image, repository, demo } = project;
  const imageSizes = featured
    ? "(max-width: 42rem) 92vw, (max-width: 82rem) 51vw, 664px"
    : "(max-width: 42rem) 92vw, (max-width: 58rem) 26vw, (max-width: 82rem) 30vw, 384px";

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <div className={styles.copy}>
        <p className={`label ${styles.category}`}>{category}</p>
        <h3>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.features}>
          {features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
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
          {demo ? (
            <ActionLink href={demo} accessibleLabel={`Open demo for ${title}`}>
              Open demo <span aria-hidden="true">↗</span>
            </ActionLink>
          ) : (
            <p className={styles.demoNote}>No public demo linked.</p>
          )}
        </div>
      </div>
      <div className={`${styles.artwork} ${image ? "" : styles[artwork]}`}>
        {image ? (
          <ProjectScreenshot {...image} className={styles.preview} sizes={imageSizes} />
        ) : (
          <div className={styles.motif} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>
    </article>
  );
}
