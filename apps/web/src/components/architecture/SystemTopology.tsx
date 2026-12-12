import { l10n } from "@/l10n";
import { useId } from "react";

import styles from "./topology.module.css";

export default function SystemTopology() {
  const gridId = useId();
  const { diagram } = l10n.architecture;

  return (
    <figure className="min-w-0">
      <div
        className={`${styles.diagram} border-border overflow-hidden rounded-sm border shadow-xl`}
      >
        {/* Diagram header */}
        <div
          className={`${styles.caption} flex items-center justify-between px-4 py-3`}
        >
          <div>
            <p className="font-mono text-[10px] tracking-widest">
              {diagram.heading}
            </p>
            <p className={`${styles.captionDetail} mt-1 text-[9px]`}>
              {diagram.caption}
            </p>
          </div>

          <span className="flex items-center gap-2 font-mono text-[9px]">
            <span className="bg-accent-signal h-2 w-2 rounded-full" />
            {diagram.modelView}
          </span>
        </div>

        {/* Architecture diagram */}
        <div className="p-3 sm:p-5">
          <svg
            viewBox="0 45 600 290"
            role="img"
            aria-label={diagram.ariaLabel}
            className="h-auto w-full"
          >
            <defs>
              <pattern
                id={gridId}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="var(--diagram-grid)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect y="45" width="600" height="290" fill={`url(#${gridId})`} />

            {/* Connections */}
            <g
              fill="none"
              stroke="var(--accent-signal)"
              strokeWidth="2"
              strokeDasharray="6 6"
            >
              <path d="M 135 190 H 235" />
              <path d="M 345 190 H 390 V 100 H 425" />
              <path d="M 480 135 V 245" />
            </g>

            {/* Connection markers */}
            <g fill="var(--accent)">
              <circle cx="185" cy="190" r="4" />
              <circle cx="390" cy="190" r="4" />
              <circle cx="390" cy="100" r="4" />
            </g>

            {/* Client node */}
            <g>
              <rect
                x="25"
                y="155"
                width="110"
                height="70"
                rx="4"
                fill="var(--surface)"
                stroke="var(--accent-signal)"
                strokeWidth="1.5"
              />
              <text
                x="80"
                y="184"
                fill="var(--foreground)"
                textAnchor="middle"
                fontSize="13"
                fontWeight="600"
              >
                {diagram.client.title}
              </text>
              <text
                x="80"
                y="203"
                fill="var(--text-secondary)"
                textAnchor="middle"
                fontSize="9"
              >
                {diagram.client.description}
              </text>
            </g>

            {/* API gateway */}
            <g>
              <rect
                x="235"
                y="155"
                width="110"
                height="70"
                rx="4"
                fill="var(--accent)"
                stroke="var(--accent)"
              />
              <text
                x="290"
                y="184"
                fill="var(--on-accent)"
                textAnchor="middle"
                fontSize="13"
                fontWeight="600"
              >
                {diagram.gateway.title}
              </text>
              <text
                x="290"
                y="203"
                fill="var(--on-accent)"
                textAnchor="middle"
                fontSize="9"
              >
                {diagram.gateway.description}
              </text>
            </g>

            {/* Application services */}
            <g>
              <rect
                x="425"
                y="65"
                width="145"
                height="70"
                rx="4"
                fill="var(--surface)"
                stroke="var(--accent-signal)"
                strokeWidth="1.5"
              />
              <text
                x="497"
                y="94"
                fill="var(--foreground)"
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
              >
                {diagram.services.title}
              </text>
              <text
                x="497"
                y="113"
                fill="var(--text-secondary)"
                textAnchor="middle"
                fontSize="9"
              >
                {diagram.services.description}
              </text>
            </g>

            {/* Database */}
            <g>
              <rect
                x="425"
                y="245"
                width="145"
                height="70"
                rx="4"
                fill="var(--surface)"
                stroke="var(--accent-signal)"
                strokeWidth="1.5"
              />
              <text
                x="497"
                y="274"
                fill="var(--foreground)"
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
              >
                {diagram.data.title}
              </text>
              <text
                x="497"
                y="293"
                fill="var(--text-secondary)"
                textAnchor="middle"
                fontSize="9"
              >
                {diagram.data.description}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </figure>
  );
}
