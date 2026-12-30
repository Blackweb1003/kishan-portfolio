import type { ArchitectureFlow } from "@/content/projects";
import styles from "./case-study.module.css";

export function ArchitectureDiagram({ flow, traceable }: { flow: ArchitectureFlow; traceable: boolean }) {
  const steps = (
    <ol className={styles.diagramSteps} role="list">
      {flow.steps.map(({ title, detail }, index) => {
        const titleId = `architecture-step-title-${index}`;
        const detailId = `architecture-step-${index}`;

        return (
          <li key={title} className={styles.diagramStep}>
            {traceable ? (
              <label className={styles.diagramOption}>
                <span className={styles.diagramOptionTitle}>
                  <input
                    type="radio"
                    name="architecture-step"
                    value={index}
                    defaultChecked={index === 0}
                    aria-labelledby={titleId}
                    aria-describedby={detailId}
                  />
                  <strong id={titleId}>{title}</strong>
                </span>
                <span className={styles.diagramDetail} id={detailId}>{detail}</span>
              </label>
            ) : (
              <>
                <strong>{title}</strong>
                <p className={styles.diagramDetail}>{detail}</p>
              </>
            )}
            {index < flow.steps.length - 1 && (
              <span className={styles.connector} aria-hidden="true">→</span>
            )}
          </li>
        );
      })}
    </ol>
  );

  return (
    <figure className={styles.diagram} aria-labelledby="architecture-caption">
      <figcaption id="architecture-caption" className={styles.diagramCaption}>{flow.caption}</figcaption>
      {traceable ? (
        <fieldset className={styles.diagramControls}>
          <legend className="sr-only">Trace the architecture flow</legend>
          {steps}
        </fieldset>
      ) : steps}
      {flow.note && <p className={styles.diagramNote}>{flow.note}</p>}
    </figure>
  );
}
