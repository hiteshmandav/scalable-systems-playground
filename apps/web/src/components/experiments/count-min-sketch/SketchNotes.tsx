import { l10n } from "@/l10n";
import paper from "@/components/ui/notebook-paper.module.css";
import styles from "./sketch-notes.module.css";

const { reading, applications, takeaways, streamUpdates } =
  l10n.experiments.countMinSketchPage;

function Reference({ source }: { source: { label: string; href: string } }) {
  return (
    <a className={paper.link} href={source.href}>
      {source.label} <span aria-hidden="true">↗</span>
    </a>
  );
}

function DistributedDiagram() {
  const copy = applications.diagram;

  return (
    <figure className={styles.diagram}>
      <figcaption className="text-lg font-bold">{copy.heading}</figcaption>
      <ol className={styles.pipeline}>
        <li className={styles.workers}>
          {[copy.left, copy.right].map(([heading, detail]) => (
            <div className={styles.node} key={heading}>
              <strong>{heading}</strong>
              <span>{detail}</span>
            </div>
          ))}
        </li>
        {[copy.merge, copy.query].map(([heading, detail]) => (
          <li className={styles.node} key={heading}>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
            <strong>{heading}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ol>
      <p className="text-sm leading-6">{copy.note}</p>
    </figure>
  );
}

export default function SketchNotes() {
  return (
    <>
      <section
        id="reading-the-grid"
        aria-labelledby="reading-the-grid-heading"
        className={styles.section}
        tabIndex={-1}
      >
        <h2 id="reading-the-grid-heading" className="text-2xl font-bold">
          {reading.heading}
        </h2>
        <div className={styles.prose}>
          <h3>{reading.problemHeading}</h3>
          <p>{reading.problem}</p>
        </div>
        <div className={styles.tableFrame}>
          <table aria-label={reading.comparison.label}>
            <thead>
              <tr>
                {reading.comparison.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reading.comparison.rows.map(([method, storage, result]) => (
                <tr key={method}>
                  <th scope="row">{method}</th>
                  <td>{storage}</td>
                  <td>{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.prose}>
          <h3>{reading.gridHeading}</h3>
          <p>{reading.dimensions}</p>
        </div>
        <div className={styles.steps}>
          <section className={styles.prose}>
            <h4>{reading.insertHeading}</h4>
            <p>{reading.insertDescription}</p>
          </section>
          <section className={styles.prose}>
            <h4>{reading.queryHeading}</h4>
            <p>{reading.queryDescription}</p>
          </section>
        </div>

        <figure className={styles.example}>
          <figcaption
            id="worked-example-caption"
            className="font-hand text-accent text-base sm:text-lg"
          >
            {reading.example.heading}
          </figcaption>
          <p>{reading.example.intro}</p>
          <div className={styles.tableFrame}>
            <table aria-labelledby="worked-example-caption">
              <thead>
                <tr>
                  {reading.example.columns.map((column) => (
                    <th scope="col" key={column}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reading.example.rows.map(
                  ([algorithm, bucket, before, after]) => (
                    <tr key={algorithm}>
                      <th scope="row">{algorithm}</th>
                      <td>{bucket}</td>
                      <td>{before}</td>
                      <td>
                        <strong>{after}</strong>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
          <p>{reading.example.result}</p>
        </figure>

        <div className={styles.prose}>
          <h3>{reading.collisionsHeading}</h3>
          <p>{reading.collisions}</p>
          <h3>{reading.accuracyHeading}</h3>
          <p>{reading.accuracyIntro}</p>
          <p className={styles.formula}>
            <code>{reading.dimensionsFormula}</code>
          </p>
          <p>{reading.bound}</p>
          <p>{reading.sizingExample}</p>
          <p>
            {reading.hashing} <Reference source={reading.paper} />
          </p>
        </div>

        <section className={styles.prose}>
          <h3>{reading.complexityHeading}</h3>
          <dl className={styles.limits}>
            {reading.complexity.map(([heading, detail]) => (
              <div key={heading}>
                <dt>{heading}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </section>

      <section
        id="use-cases"
        aria-labelledby="use-cases-heading"
        className={styles.section}
        tabIndex={-1}
      >
        <h2 id="use-cases-heading" className="text-2xl font-bold">
          {applications.heading}
        </h2>
        <DistributedDiagram />
        <div className={styles.steps}>
          {applications.entries.map((entry) => (
            <section key={entry.title} className={styles.prose}>
              <h3>{entry.title}</h3>
              <p>{entry.problem}</p>
              <p>
                {entry.approach}{" "}
                {"source" in entry && <Reference source={entry.source} />}
              </p>
            </section>
          ))}
        </div>
      </section>

      <section
        id="takeaways"
        aria-labelledby="takeaways-heading"
        className={styles.section}
        tabIndex={-1}
      >
        <h2 id="takeaways-heading" className="font-hand text-accent text-xl">
          {takeaways.heading}
        </h2>
        <ul className={styles.takeaways}>
          {takeaways.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section
        id="time-windows-and-removals"
        aria-labelledby="time-windows-and-removals-heading"
        className={styles.section}
      >
        <h2
          id="time-windows-and-removals-heading"
          className="text-2xl font-bold"
        >
          {streamUpdates.heading}
        </h2>
        <div className={styles.prose}>
          <p>{streamUpdates.intro}</p>
          <h3>{streamUpdates.windowsHeading}</h3>
          <p>{streamUpdates.windows}</p>
          <p>
            {streamUpdates.expiration}{" "}
            <Reference source={streamUpdates.windowsSource} />
          </p>
          <h3>{streamUpdates.removalHeading}</h3>
          <p>{streamUpdates.removal}</p>
          <p>
            {streamUpdates.validation}{" "}
            <Reference source={streamUpdates.removalSource} />
          </p>
        </div>
      </section>
    </>
  );
}
