import styles from "./hero-blueprint.module.css";

const layers = [
  { id: "frontend", label: "Frontend", description: "Renders the interface and sends requests." },
  { id: "backend", label: "Backend", description: "Handles requests and applies application logic." },
  { id: "database", label: "Database", description: "Stores and retrieves application data." },
] as const;

export function HeroBlueprint() {
  return (
    <div className={styles.blueprint}>
      <div className={styles.assembly} aria-hidden="true">
        <div className={`${styles.layer} ${styles.database}`} />
        <div className={`${styles.layer} ${styles.backend}`} />
        <div className={`${styles.layer} ${styles.frontend}`}>
          <span className={styles.tile} />
          <span className={styles.tile} />
          <span className={styles.tile} />
        </div>
      </div>
      <fieldset className={styles.controls}>
        <legend className="sr-only">Explore a full-stack application</legend>
        {layers.map(({ id, label, description }) => (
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
            <span id={`hero-layer-${id}`} hidden>{description}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
