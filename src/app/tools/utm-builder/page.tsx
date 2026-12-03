import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { UtmBuilder } from "@/components/tools/UtmBuilder";

export const metadata: Metadata = { title: "UTM builder", description: "Build clean, consistent tracking links with presets for Google Ads, Meta Ads and email." };

export default function Page() {
  return (
    <ToolShell tag="Tracking" title="UTM builder" intro="Build clean, consistent tracking links with presets for Google Ads, Meta Ads and email.">
      <UtmBuilder />
    </ToolShell>
  );
}
