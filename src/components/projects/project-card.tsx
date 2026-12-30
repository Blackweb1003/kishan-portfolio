import styles from "./project-card.module.css";

type ProjectCardProps = {
  title: string;
  category: string;
  description: string;
  artwork: "clinic" | "document" | "exchange";
  status?: string;
};

export function ProjectCard({ title, category, description, artwork, status }: ProjectCardProps) {
  const featured = artwork === "clinic";

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <div className={styles.copy}>
        <p className={`label ${styles.category}`}>{category}</p>
        <h3>{title}</h3>
        <p className={styles.description}>{description}</p>
        {status && <p className={styles.status}>{status}</p>}
      </div>
      <div className={`${styles.artwork} ${styles[artwork]}`} aria-hidden="true">
        <div className={styles.motif}>
          <span />
          <span />
          <span />
        </div>
      </div>
    </article>
  );
}
