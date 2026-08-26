import { NextResponse } from "next/server";
import { analyzeReportWithAI } from "@/lib/ai/analyze-report";

export const maxDuration = 60; // Allow longer execution for Vercel/Next.js edge cases

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const language = formData.get("language") as string || "English";

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file type
    const validMimeTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];
    if (!validMimeTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF, PNG, or JPG." },
        { status: 400 }
      );
    }

    // Validate file size (e.g. max 10MB)
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File is too large. Maximum size is 10MB." },
        { status: 400 }
      );
    }

    // Convert file to Base64 for the AI service
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Data = buffer.toString("base64");

    // Call the AI Service
    const aiResult = await analyzeReportWithAI({
      mimeType: file.type,
      data: base64Data,
      language
    });

    return NextResponse.json({ success: true, data: aiResult });

  } catch (error: any) {
    console.error("API /analyze error:", error);
    
    // Provide a safe, non-technical error to the client
    const errorMessage = error.message?.includes("AI is not configured") 
      ? "AI service is currently unavailable (API key not configured)."
      : "We couldn't reliably analyze this report. Please check the document quality and try again.";

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
