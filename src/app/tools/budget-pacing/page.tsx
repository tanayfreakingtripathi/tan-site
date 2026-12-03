import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { BudgetPacing } from "@/components/tools/BudgetPacing";

export const metadata: Metadata = { title: "Budget pacing calculator", description: "Check if your ad spend is on track for the month and get the daily budget you need from today." };

export default function Page() {
  return (
    <ToolShell tag="Calculator" title="Budget pacing calculator" intro="Check if your ad spend is on track for the month and get the daily budget you need from today.">
      <BudgetPacing />
    </ToolShell>
  );
}
