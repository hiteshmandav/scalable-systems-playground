import { l10n } from "@/l10n";
import type { Metadata } from "next";
import ExperimentIndex from "@/components/experiments/ExperimentIndex";

export const metadata: Metadata = {
  title: l10n.notebook.tabs.experiments.label,
};

export default function ExperimentsPage() {
  return <ExperimentIndex />;
}
