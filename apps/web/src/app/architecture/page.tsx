import { l10n } from "@/l10n";
import type { Metadata } from "next";
import ArchitectureSection from "@/components/architecture/ArchitectureSection";

export const metadata: Metadata = {
  title: l10n.notebook.tabs.architecture.label,
};

export default function ArchitecturePage() {
  return <ArchitectureSection />;
}
