import { z } from "zod";

export const findingStatusEnum = z.enum([
  "within_range",
  "below_range",
  "above_range",
  "needs_attention",
  "unknown"
]);

export const FindingSchema = z.object({
  testName: z.string().describe("The name of the medical test or finding."),
  value: z.string().describe("The reported value. Use exact string from report."),
  unit: z.string().describe("The unit of measurement (e.g. g/dL, mg/dL). Empty string if none."),
  referenceRange: z.string().describe("The reference range printed on the report. Use 'unknown' if not present."),
  status: findingStatusEnum.describe("The status of the finding based on the reference range provided."),
  simpleExplanation: z.string().describe("A plain language, non-diagnostic explanation of what this test value implies."),
  jargonExplanation: z.string().describe("A plain language definition of the medical term itself.")
});

export const ReportDataSchema = z.object({
  reportType: z.string().describe("The general type of the report (e.g., Complete Blood Count, Lipid Panel, Unknown)."),
  reportDate: z.string().describe("The date of the report, if available. Use 'unknown' if not present."),
  summary: z.string().describe("A high-level, non-diagnostic summary of the report in plain language."),
  findings: z.array(FindingSchema).describe("List of individual tests/findings extracted from the report."),
  doctorQuestions: z.array(z.string()).length(3).describe("Exactly 3 non-prescriptive questions the patient should ask their doctor."),
  safetyNotes: z.array(z.string()).describe("Any specific safety notes or uncertainties about interpreting this specific report.")
});

export type Finding = z.infer<typeof FindingSchema>;
export type ReportData = z.infer<typeof ReportDataSchema>;
