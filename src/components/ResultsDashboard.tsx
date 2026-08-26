"use client";

import { useState } from "react";
import { ReportData, Finding, FindingStatus } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ShieldAlert, Info, AlertTriangle, CheckCircle2, FileQuestion, Copy, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function ResultsDashboard({ data, isDemo = false }: { data: ReportData, isDemo?: boolean }) {
  const router = useRouter();
  const [language, setLanguage] = useState<"en" | "te">("en");
  const [filter, setFilter] = useState<FindingStatus | "all">("all");

  const getStatusConfig = (status: FindingStatus) => {
    switch (status) {
      case "within_range":
        return { label: "Within Range", color: "bg-green-100 text-green-800 border-green-200", icon: <CheckCircle2 className="w-4 h-4 text-green-600" /> };
      case "needs_attention":
        return { label: "Needs Attention", color: "bg-amber-100 text-amber-800 border-amber-200", icon: <AlertTriangle className="w-4 h-4 text-amber-600" /> };
      case "critical":
        return { label: "Outside Range", color: "bg-red-100 text-red-800 border-red-200", icon: <AlertTriangle className="w-4 h-4 text-red-600" /> };
      default:
        return { label: "Unknown", color: "bg-slate-100 text-slate-800 border-slate-200", icon: <Info className="w-4 h-4 text-slate-600" /> };
    }
  };

  const filteredFindings = data.findings.filter(f => filter === "all" || f.status === filter);

  const withinCount = data.findings.filter(f => f.status === "within_range").length;
  const attentionCount = data.findings.filter(f => f.status === "needs_attention").length;
  const criticalCount = data.findings.filter(f => f.status === "critical").length;

  const summaryText = language === "te" && data.teluguSummary ? data.teluguSummary : data.summary;

  const handleDelete = () => {
    sessionStorage.removeItem("ai_report_data");
    sessionStorage.removeItem("is_demo_mode");
    router.push("/");
  };

  const handleCopyQuestions = () => {
    navigator.clipboard.writeText(data.doctorQuestions.join("\n"));
    alert("Questions copied to clipboard!");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
      {isDemo && (
        <div className="bg-amber-100 border border-amber-300 rounded-lg p-4 text-amber-900 flex justify-center items-center gap-2 text-sm font-medium">
          <AlertTriangle className="h-5 w-5" />
          DEMO REPORT: This is synthetic information created for demonstration purposes. It does not represent a real patient.
        </div>
      )}

      {/* Header and Language Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Your Report, Simplified</h1>
          <p className="text-slate-500 mt-1">
            {data.reportType} • {data.date} • {data.findings.length} values analyzed
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-600">Language:</span>
          <Select value={language} onValueChange={(v) => { if (v) setLanguage(v as "en" | "te"); }}>
            <SelectTrigger className="w-[140px] bg-white">
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Card */}
      <Card className="border-teal-100 shadow-sm bg-teal-50/30">
        <CardHeader>
          <CardTitle className="text-xl text-teal-900">In Simple Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-slate-700 leading-relaxed">
            {summaryText}
          </p>
        </CardContent>
      </Card>

      {/* Findings Overview */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Findings Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button 
            onClick={() => setFilter(filter === "within_range" ? "all" : "within_range")}
            className={`p-4 rounded-xl border text-left transition-all ${filter === "within_range" ? "ring-2 ring-green-500 border-green-500 bg-green-50" : "bg-white hover:bg-slate-50 border-slate-200"}`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-slate-700">Within Range</span>
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-green-600">{withinCount}</div>
          </button>
          
          <button 
            onClick={() => setFilter(filter === "needs_attention" ? "all" : "needs_attention")}
            className={`p-4 rounded-xl border text-left transition-all ${filter === "needs_attention" ? "ring-2 ring-amber-500 border-amber-500 bg-amber-50" : "bg-white hover:bg-slate-50 border-slate-200"}`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-slate-700">Needs Attention</span>
              <AlertTriangle className="h-5 w-5 text-amber-500" />
            </div>
            <div className="text-3xl font-bold text-amber-600">{attentionCount}</div>
          </button>
          
          <button 
            onClick={() => setFilter(filter === "critical" ? "all" : "critical")}
            className={`p-4 rounded-xl border text-left transition-all ${filter === "critical" ? "ring-2 ring-red-500 border-red-500 bg-red-50" : "bg-white hover:bg-slate-50 border-slate-200"}`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-slate-700">Outside Range</span>
              <AlertTriangle className="h-5 w-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-red-600">{criticalCount}</div>
          </button>
        </div>
      </div>

      {/* Medical Values Cards */}
      <div className="space-y-4">
        {filteredFindings.map((finding) => {
          const statusConfig = getStatusConfig(finding.status);
          const explanation = language === "te" && finding.teluguExplanation ? finding.teluguExplanation : finding.simpleExplanation;
          
          return (
            <Card key={finding.id} className="overflow-hidden border-slate-200 shadow-sm">
              <div className={`h-1.5 w-full ${statusConfig.color.split(' ')[0]}`}></div>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  
                  {/* Left Side: Value Data */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-lg font-semibold text-slate-900">{finding.testName}</h3>
                      <Badge variant="outline" className={`${statusConfig.color} flex gap-1 items-center px-2.5 py-0.5 rounded-full`}>
                        {statusConfig.icon}
                        {statusConfig.label}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 max-w-sm">
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <div className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-wider">Reported Value</div>
                        <div className="text-xl font-bold text-slate-900">{finding.value} <span className="text-sm font-normal text-slate-500">{finding.unit}</span></div>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <div className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-wider">Reference</div>
                        <div className="text-lg font-medium text-slate-700">{finding.referenceRange} <span className="text-sm font-normal text-slate-500">{finding.unit}</span></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Side: Explanation */}
                  <div className="flex-1 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-semibold text-slate-900">Explanation</h4>
                      
                      {finding.jargonExplanation && (
                        <Popover>
                          <PopoverTrigger>
                            <Button variant="ghost" size="sm" className="h-8 text-xs text-teal-600 hover:text-teal-700 hover:bg-teal-50">
                              <Info className="w-3.5 h-3.5 mr-1" />
                              What is this?
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-80 p-4 shadow-lg bg-white">
                            <div className="space-y-2">
                              <h5 className="font-semibold text-sm">Medical Term: {finding.testName}</h5>
                              <p className="text-sm text-slate-600 leading-relaxed">
                                {finding.jargonExplanation}
                              </p>
                            </div>
                          </PopoverContent>
                        </Popover>
                      )}
                    </div>
                    <p className="text-slate-700 leading-relaxed">{explanation}</p>
                  </div>

                </div>
              </CardContent>
            </Card>
          );
        })}
        {filteredFindings.length === 0 && (
          <div className="text-center py-12 text-slate-500 border-2 border-dashed rounded-xl">
            No findings match this filter.
          </div>
        )}
      </div>

      {/* Doctor Questions */}
      <Card className="border-blue-200 shadow-sm overflow-hidden">
        <div className="bg-blue-600 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-white">
            <FileQuestion className="h-5 w-5" />
            <h2 className="text-xl font-bold">Questions to Ask Your Doctor</h2>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={handleCopyQuestions} className="text-xs font-medium">
              <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy
            </Button>
          </div>
        </div>
        <CardContent className="p-6 bg-blue-50/30">
          <ul className="space-y-4">
            {data.doctorQuestions.map((q, idx) => (
              <li key={idx} className="flex gap-4 p-4 bg-white rounded-lg border border-blue-100 shadow-sm">
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                  0{idx + 1}
                </span>
                <p className="text-slate-800 font-medium self-center">{q}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Safety Notice & Delete */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t pt-8 pb-4">
        <div className="flex items-start gap-3 max-w-2xl text-sm text-slate-500">
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-slate-400" />
          <p>
            <strong className="text-slate-700 block mb-1">Important Disclaimer</strong>
            MedClear AI provides general educational information based on the uploaded document. It does not diagnose medical conditions, prescribe treatments, or replace professional medical advice.
          </p>
        </div>
        <Button variant="outline" onClick={handleDelete} className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 shrink-0">
          <Trash2 className="h-4 w-4 mr-2" />
          Delete Report
        </Button>
      </div>
    </div>
  );
}
