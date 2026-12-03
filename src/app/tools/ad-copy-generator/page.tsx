import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { AdCopyGenerator } from "@/components/tools/AdCopyGenerator";

export const metadata: Metadata = { title: "AI ad copy generator", description: "Describe your product and get 15 headlines and 4 descriptions for a Google responsive search ad, already within character limits." };

export default function Page() {
  return (
    <ToolShell tag="AI" title="AI ad copy generator" intro="Describe your product and get 15 headlines and 4 descriptions for a Google responsive search ad, already within character limits.">
      <AdCopyGenerator />
    </ToolShell>
  );
}
