import { l10n } from "@/l10n";
import styles from "./overview.module.css";

export default function RequestSketch() {
  const copy = l10n.overview.diagram;

  return (
    <figure
      className={styles.figure}
      aria-labelledby="overview-diagram-heading"
    >
      <figcaption
        id="overview-diagram-heading"
        className={styles.figureHeading}
      >
        {copy.heading}
      </figcaption>
      <svg viewBox="0 0 440 232" aria-hidden="true" className={styles.sketch}>
        <defs>
          <pattern
            id="overview-grid"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="var(--diagram-grid)" />
          </pattern>
          <marker
            id="overview-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path
              d="M1 1 7 4 1 7"
              fill="none"
              stroke="var(--diagram-muted)"
              strokeWidth="1.2"
            />
          </marker>
        </defs>

        <rect x="0" y="0" width="440" height="232" fill="url(#overview-grid)" />
        <g className={styles.connections} markerEnd="url(#overview-arrow)">
          <path d="M122 62H168" />
          <path d="M272 62H318" />
          <path d="M388 104V149" />
          <path d="M351 104v20h-96v25" />
        </g>

        <g className={styles.nodes}>
          <rect x="14" y="22" width="108" height="82" rx="6" />
          <rect x="168" y="22" width="104" height="82" rx="6" />
          <rect x="318" y="22" width="108" height="82" rx="6" />
          <rect x="201" y="149" width="108" height="72" rx="6" />
          <rect x="326" y="149" width="100" height="72" rx="6" />
        </g>

        <g className={styles.glyphs}>
          <path d="M54 44h28v19H54zM55 49h26M61 67h14" />
          <path d="M217 42h-10v24h10m6-24h10v24h-10m-12-12h18m-5-5 5 5-5 5" />
          <path d="M360 42h24v11h-24zm0 13h24v11h-24zm5-8h2m-2 13h2m5-13h7m-7 13h7" />
          <path d="m244 169 11-6 11 6-11 6zm0 6 11 6 11-6m-22 6 11 6 11-6" />
          <ellipse cx="376" cy="167" rx="10" ry="4" />
          <path d="M366 167v14c0 5 20 5 20 0v-14m-20 7c0 5 20 5 20 0" />
        </g>

        <g className={styles.nodeLabels} textAnchor="middle">
          <text x="68" y="89">
            {copy.client}
          </text>
          <text x="220" y="89">
            {copy.gateway}
          </text>
          <text x="372" y="89">
            {copy.service}
          </text>
          <text x="255" y="208">
            {copy.cache}
          </text>
          <text x="376" y="208">
            {copy.database}
          </text>
        </g>
      </svg>
      <p className={styles.caption}>{copy.caption}</p>
    </figure>
  );
}
