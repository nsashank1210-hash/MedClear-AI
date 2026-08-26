"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import { ReportData } from "@/lib/mockData"; // Use existing types (or we can use our Zod inferred type)
import { Loader2 } from "lucide-react";

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedData = sessionStorage.getItem("ai_report_data");
    const isDemo = sessionStorage.getItem("is_demo_mode") === "true";

    if (storedData) {
      try {
        setData(JSON.parse(storedData));
      } catch (err) {
        console.error("Failed to parse report data", err);
        router.push("/analyze");
      }
    } else {
      router.push("/analyze");
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
      </div>
    );
  }

  if (!data) return null;

  return <ResultsDashboard data={data} isDemo={false} />;
}
