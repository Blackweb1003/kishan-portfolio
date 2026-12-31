import styles from "./hero-blueprint.module.css";

const layers = [
  { id: "frontend", label: "Frontend", description: "Renders the interface and sends requests." },
  { id: "backend", label: "Backend", description: "Handles requests and applies application logic." },
  { id: "database", label: "Database", description: "Stores and retrieves application data." },
] as const;

export function HeroBlueprint() {
  return (
    <div className={styles.blueprint}>
      <div className={`label ${styles.diagramLabel}`} aria-hidden="true">Application layers</div>
      <div className={styles.assembly} aria-hidden="true">
        <div className={`${styles.layer} ${styles.database}`} />
        <div className={`${styles.layer} ${styles.backend}`} />
        <div className={`${styles.layer} ${styles.frontend}`}>
          <span className={styles.tile} />
          <span className={styles.tile} />
          <span className={styles.tile} />
        </div>
        <span className={`${styles.connection} ${styles.request}`} />
        <span className={`${styles.connection} ${styles.storage}`} />
      </div>
      <fieldset className={styles.controls}>
        <legend className="sr-only">Explore a full-stack application</legend>
        {layers.map(({ id, label }) => (
          <label key={id} className={styles.option}>
            <input
              className="sr-only"
              type="radio"
              name="hero-layer"
              value={id}
              defaultChecked={id === "frontend"}
              aria-describedby={`hero-layer-${id}`}
            />
            <span className={styles.control}>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className={styles.descriptions}>
        {layers.map(({ id, description }) => (
          <p key={id} id={`hero-layer-${id}`} data-layer={id}>{description}</p>
        ))}
      </div>
    </div>
  );
}
