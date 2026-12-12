import { l10n } from "@/l10n";

export type ExperimentStatus = "available" | "in-development" | "planned";

export interface Experiment {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  concepts: readonly string[];
  status: ExperimentStatus;
  featured?: boolean;
  href?: string;
  studyQuestion?: string;
}

export const experiments: Experiment[] = [
  {
    id: "count-min-sketch",
    number: "01",
    status: "available",
    featured: true,
    href: "/experiments/count-min-sketch",
    ...l10n.experiments.countMinSketch,
  },
  {
    id: "rate-limiter",
    number: "02",
    status: "planned",
    ...l10n.experiments.rateLimiter,
  },
  {
    id: "load-balancer",
    number: "03",
    status: "planned",
    ...l10n.experiments.loadBalancer,
  },
];
