import { SiteHeader } from "@/components/layout/site-header";
import { ActionLink } from "@/components/ui/action-link";
import { demoColdStartNote, type Project } from "@/content/projects";
import { ArchitectureDiagram } from "./architecture-diagram";
import { BackToWorkLink } from "./back-to-work-link";
import { ProjectScreenshot } from "./project-screenshot";
import styles from "./case-study.module.css";

export function CaseStudyLayout({ project }: { project: Project }) {
  const { category, title, description, stack, caseStudy, repository, demo, status, source } = project;
  const { problem, audience, workflow, flow, decisions, validation, limitations, gallery } = caseStudy;
  const productScope = flow.kind === "product-scope";

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader isProject />
      <main id="main-content" className={`shell ${styles.page}`} tabIndex={-1}>
        <BackToWorkLink />
        <article aria-labelledby="project-title">
          <header className={styles.hero}>
            <div>
              <p className={`label ${styles.category}`}>{category}</p>
              <h1 id="project-title" className={styles.title}>{title}</h1>
              <p className={styles.summary}>{description}</p>
            </div>
            <div className={styles.projectStatus}>
              <dl>
                <dt className="label">Project status</dt>
                <dd>{status}</dd>
              </dl>
              {(repository || demo) && (
                <div className={styles.projectLinks}>
                  {repository && (
                    <ActionLink href={repository} accessibleLabel={`View source for ${title} on GitHub`}>View source <span aria-hidden="true">↗</span></ActionLink>
                  )}
                  {demo && (
                    <ActionLink href={demo.url} variant="accent" accessibleLabel={`Live demo: ${title}`} describedBy="demo-access demo-startup">
                      Live demo <span aria-hidden="true">↗</span>
                    </ActionLink>
                  )}
                </div>
              )}
              {source === "private" && <p>Private source</p>}
              {demo ? (
                <>
                  <p id="demo-access">{demo.access} No recruiter demo account is available.</p>
                  <p id="demo-startup">{demoColdStartNote}</p>
                </>
              ) : <p>No public demo linked.</p>}
            </div>
          </header>

          <section className={styles.detailSection} aria-labelledby="problem-title">
            <h2 id="problem-title" className="section-reveal">Problem and audience</h2>
            <div className={styles.sectionContent}>
              <p>{problem}</p>
              <dl className={styles.audience}>
                <dt>Target users</dt>
                <dd>{audience}</dd>
              </dl>
            </div>
          </section>

          <section className={styles.detailSection} aria-labelledby="workflow-title">
            <h2 id="workflow-title" className="section-reveal">Workflow</h2>
            <ol className={`${styles.sectionContent} ${styles.steps}`}>
              {workflow.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>

          <section className={styles.wideSection} aria-labelledby="architecture-title">
            <h2 id="architecture-title" className="section-reveal">{productScope ? "Product scope" : "Technical architecture"}</h2>
            {source === "private" && !productScope && (
              <p className={styles.evidenceNote}>Architecture and workflow are based on the owner’s technical documentation.</p>
            )}
            <ArchitectureDiagram flow={flow} traceable={!productScope} />
            {stack && (
              <div className={styles.stack}>
                <h3>Technology stack</h3>
                <ul role="list">
                  {stack.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            )}
          </section>

          {gallery?.length ? (
            <section className={styles.wideSection} aria-labelledby="screenshots-title">
              <h2 id="screenshots-title" className="section-reveal">Screenshots</h2>
              <div className={styles.gallery}>
                {gallery.map(({ src, alt, caption }) => (
                  <figure key={src}>
                    <a href={src} target="_blank" rel="noopener" className={styles.screenshot}>
                      <ProjectScreenshot src={src} alt={alt} sizes="(max-width: 29.4rem) calc(100vw - 2.5rem), (max-width: 42rem) 91.5vw, (max-width: 82rem) calc(45.75vw - 0.75rem), 580px" />
                      <span className="sr-only"> View full size in a new tab</span>
                      <span className={styles.screenshotAction} aria-hidden="true">↗</span>
                    </a>
                    <figcaption>{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {decisions?.length ? (
            <section className={styles.detailSection} aria-labelledby="decisions-title">
              <h2 id="decisions-title" className="section-reveal">Engineering trade-offs</h2>
              <div className={styles.sectionContent}>
                {decisions.map(({ title, detail }) => (
                  <div key={title} className={styles.decision}>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section className={styles.detailSection} aria-labelledby="validation-title">
            <h2 id="validation-title" className="section-reveal">Validation and limitations</h2>
            <div className={styles.sectionContent}>
              <p>{validation}</p>
              <ul className={styles.limitations}>
                {limitations.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </section>
        </article>
        <footer className={styles.footer}>
          <BackToWorkLink />
        </footer>
      </main>
    </>
  );
}
