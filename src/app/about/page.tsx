import { Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Sparkles className="h-10 w-10 text-teal-600" />
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">About MedClear AI</h1>
      </div>
      
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p className="text-xl font-medium text-slate-900">
          Our mission is to make medical information easier to understand for everyone.
        </p>
        
        <p>
          Medical reports are often filled with complex jargon, confusing abbreviations, and numbers that are difficult to interpret without a medical degree. We believe that patients have a right to understand their own health data.
        </p>

        <p>
          MedClear AI was built to bridge the communication gap between patients and healthcare providers. By translating complex laboratory results into plain language, we empower patients to have more informed, productive conversations with their doctors.
        </p>

        <p>
          We are committed to building tools that are safe, accessible, and user-friendly. Our application supports multiple regional languages to ensure that language barriers do not prevent anyone from understanding their health.
        </p>
      </div>
    </div>
  );
}
