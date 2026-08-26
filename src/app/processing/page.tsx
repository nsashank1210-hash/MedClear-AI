"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, CircleDashed, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  "Reading document...",
  "Extracting medical values...",
  "Understanding terminology...",
  "Checking reported ranges...",
  "Preparing your explanation..."
];

export default function ProcessingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Simulate progression through steps
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 1200);

    // After all steps, redirect to results
    const redirectTimer = setTimeout(() => {
      router.push("/results");
    }, steps.length * 1200 + 500);

    return () => {
      clearInterval(interval);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Analyzing Your Report</h1>
        <p className="text-slate-600">Please wait while MedClear AI processes the document.</p>
      </div>

      <Card className="w-full max-w-md border-2 shadow-lg">
        <CardContent className="p-8">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const isCompleted = index < currentStep;
              const isActive = index === currentStep;
              const isPending = index > currentStep;

              return (
                <div 
                  key={step} 
                  className={`flex items-center gap-4 transition-all duration-500 ${
                    isPending ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <div className="shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="h-6 w-6 text-teal-600" />
                    ) : isActive ? (
                      <Loader2 className="h-6 w-6 text-teal-600 animate-spin" />
                    ) : (
                      <CircleDashed className="h-6 w-6 text-slate-300" />
                    )}
                  </div>
                  <span className={`text-lg ${isActive ? "font-medium text-slate-900" : "text-slate-600"}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
