import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { RsaChecker } from "@/components/tools/RsaChecker";

export const metadata: Metadata = { title: "RSA length checker", description: "Paste your responsive search ad copy to check character limits, duplicates and keyword coverage." };

export default function Page() {
  return (
    <ToolShell tag="Google Ads" title="RSA length checker" intro="Paste your responsive search ad copy to check character limits, duplicates and keyword coverage.">
      <RsaChecker />
    </ToolShell>
  );
}
