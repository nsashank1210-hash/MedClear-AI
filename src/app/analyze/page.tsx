"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileType, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AnalyzePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const validateAndSetFile = (selectedFile: File) => {
    setError(null);
    const validTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];
    if (!validTypes.includes(selectedFile.type)) {
      setError("Please upload a PDF, PNG, or JPG file.");
      return;
    }
    
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File is too large. Maximum size is 10 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    
    setIsUploading(true);
    setError(null);

    // Provide visual feedback by routing to a processing state if desired,
    // but doing it all here allows for better error handling without complex state management.
    try {
      const formData = new FormData();
      formData.append("file", file);
      // We could add language preference here if selected beforehand
      formData.append("language", "English"); 

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to analyze report");
      }

      // Store the result safely in sessionStorage so the results page can pick it up
      sessionStorage.setItem("ai_report_data", JSON.stringify(result.data));
      sessionStorage.setItem("is_demo_mode", "false");
      
      // Navigate to results
      router.push("/results");
      
    } catch (err: any) {
      setError(err.message || "We couldn't reliably analyze this report. Please check the document quality and try again.");
      setIsUploading(false);
    }
  };

  if (isUploading) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">AI Analysis in Progress</h1>
        
        <div className="space-y-6 text-left max-w-md mx-auto bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 text-teal-700">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <span className="font-medium text-lg">Reading your document...</span>
          </div>
          <div className="flex items-center gap-4 text-teal-700">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <span className="font-medium text-lg">Extracting medical values...</span>
          </div>
          <div className="flex items-center gap-4 text-teal-700">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <span className="font-medium text-lg">Understanding terminology...</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <Loader2 className="w-6 h-6 shrink-0 animate-spin text-teal-500" />
            <span className="font-medium text-lg text-slate-600">Checking provided reference ranges...</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <div className="w-6 h-6 rounded-full border-2 border-slate-200 shrink-0" />
            <span className="font-medium text-lg">Preparing simplified explanation...</span>
          </div>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          This usually takes about 10-15 seconds. We are verifying the extracted data.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
          Upload Medical Report
        </h1>
        <p className="text-lg text-slate-600">
          We support PDF, PNG, and JPG files.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl mb-8 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-sm text-amber-900">
          <p className="font-semibold mb-1">Privacy & Safety Notice</p>
          <p>Your report may contain sensitive health information. Only upload documents you are comfortable processing. MedClear AI provides educational information and does not diagnose medical conditions or replace professional medical advice.</p>
        </div>
      </div>

      <Card 
        className={`border-2 border-dashed p-12 text-center transition-colors ${isDragging ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-300 hover:bg-slate-50'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileSelect} 
          className="hidden" 
          accept="application/pdf,image/png,image/jpeg"
        />
        
        {!file ? (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-6">
              <Upload className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Drag & drop your file here</h3>
            <p className="text-slate-500 mb-6">or click to browse from your device</p>
            <Button onClick={() => fileInputRef.current?.click()} size="lg" className="bg-teal-600 hover:bg-teal-700">
              Select File
            </Button>
            <p className="text-xs text-slate-400 mt-6">
              Supported formats: PDF, JPG, PNG • Maximum size: 10 MB
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-teal-50 rounded-xl border border-teal-100 flex items-center justify-center mb-6">
              <FileType className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-1">{file.name}</h3>
            <p className="text-sm text-slate-500 mb-6">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            
            <div className="flex gap-4">
              <Button variant="outline" onClick={clearFile}>
                Remove
              </Button>
              <Button onClick={handleAnalyze} className="bg-teal-600 hover:bg-teal-700">
                Analyze AI Report
              </Button>
            </div>
          </div>
        )}
      </Card>

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-700 rounded-lg text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );
}
