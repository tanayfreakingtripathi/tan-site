import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { RoasCalculator } from "@/components/tools/RoasCalculator";

export const metadata: Metadata = { title: "ROAS & break-even calculator", description: "Find your break-even ROAS and maximum CPA from your margin, then see whether your campaigns actually make money." };

export default function Page() {
  return (
    <ToolShell tag="Calculator" title="ROAS & break-even calculator" intro="Find your break-even ROAS and maximum CPA from your margin, then see whether your campaigns actually make money.">
      <RoasCalculator />
    </ToolShell>
  );
}
