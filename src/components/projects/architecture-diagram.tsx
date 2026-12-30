import type { ArchitectureFlow } from "@/content/projects";
import styles from "./case-study.module.css";

export function ArchitectureDiagram({ flow }: { flow: ArchitectureFlow }) {
  return (
    <figure className={styles.diagram} aria-labelledby="architecture-caption">
      <figcaption id="architecture-caption" className={styles.diagramCaption}>{flow.caption}</figcaption>
      <ol className={styles.diagramSteps} role="list">
        {flow.steps.map(({ title, detail }, index) => (
          <li key={title} className={styles.diagramStep}>
            <strong>{title}</strong>
            <p>{detail}</p>
            {index < flow.steps.length - 1 && (
              <span className={styles.connector} aria-hidden="true">→</span>
            )}
          </li>
        ))}
      </ol>
      {flow.note && <p className={styles.diagramNote}>{flow.note}</p>}
    </figure>
  );
}
