import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ReportDataSchema, ReportData } from "./schema";
import { getSystemPrompt } from "./prompts";

// The latest Google GenAI SDK (3.x) uses a different initialization
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const DEFAULT_MODEL = process.env.AI_MODEL || "gemini-2.5-pro"; // Fallback to 2.5-pro if not set

export interface AnalyzeReportOptions {
  mimeType: string;
  data: string; // Base64 string of the file
  language?: string;
}

// Convert Zod schema to Gemini GenAI Schema
// This is a simplified conversion just for our specific schema
const geminiSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    reportType: { type: Type.STRING, description: "The general type of the report" },
    reportDate: { type: Type.STRING, description: "The date of the report, if available. Use 'unknown' if not present." },
    summary: { type: Type.STRING, description: "A high-level, non-diagnostic summary of the report in plain language." },
    findings: {
      type: Type.ARRAY,
      description: "List of individual tests/findings extracted from the report.",
      items: {
        type: Type.OBJECT,
        properties: {
          testName: { type: Type.STRING, description: "The name of the medical test or finding." },
          value: { type: Type.STRING, description: "The reported value. Use exact string from report." },
          unit: { type: Type.STRING, description: "The unit of measurement. Empty string if none." },
          referenceRange: { type: Type.STRING, description: "The reference range printed on the report. Use 'unknown' if not present." },
          status: { 
            type: Type.STRING, 
            enum: ["within_range", "below_range", "above_range", "needs_attention", "unknown"],
            description: "The status of the finding based on the reference range provided." 
          },
          simpleExplanation: { type: Type.STRING, description: "A plain language, non-diagnostic explanation of what this test value implies." },
          jargonExplanation: { type: Type.STRING, description: "A plain language definition of the medical term itself." }
        },
        required: ["testName", "value", "unit", "referenceRange", "status", "simpleExplanation", "jargonExplanation"]
      }
    },
    doctorQuestions: {
      type: Type.ARRAY,
      description: "Exactly 3 non-prescriptive questions the patient should ask their doctor.",
      items: { type: Type.STRING }
    },
    safetyNotes: {
      type: Type.ARRAY,
      description: "Any specific safety notes or uncertainties about interpreting this specific report.",
      items: { type: Type.STRING }
    }
  },
  required: ["reportType", "reportDate", "summary", "findings", "doctorQuestions", "safetyNotes"]
};


export async function analyzeReportWithAI({ mimeType, data, language = "English" }: AnalyzeReportOptions): Promise<ReportData> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("AI is not configured. GEMINI_API_KEY is missing.");
  }

  const systemInstruction = getSystemPrompt(language);

  try {
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: [
        {
          role: "user",
          parts: [
            { text: "Analyze the attached medical report according to the system instructions and return the structured JSON output." },
            {
              inlineData: {
                mimeType,
                data
              }
            }
          ]
        }
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: geminiSchema,
        temperature: 0.2 // Low temperature for more factual, conservative extraction
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No text returned from the AI model.");
    }

    const jsonParsed = JSON.parse(responseText);
    
    // Validate with Zod before returning to ensure strict conformity
    const validatedData = ReportDataSchema.parse(jsonParsed);
    
    // Force exactly 3 questions if AI fails
    if (validatedData.doctorQuestions.length !== 3) {
      validatedData.doctorQuestions = [
        "What do these results mean for my overall health?",
        "Are there any lifestyle changes I should consider based on this report?",
        "Should any of these tests be monitored or repeated in the future?"
      ].slice(0, 3);
    }
    
    return validatedData;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw new Error("Failed to analyze report with AI.");
  }
}
