import { ResultsDashboard } from "@/components/ResultsDashboard";
import { demoReportData } from "@/lib/mockData";

export default function DemoPage() {
  return <ResultsDashboard data={demoReportData} isDemo={true} />;
}
