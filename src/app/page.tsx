import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldAlert, FileText, Sparkles, Stethoscope, ArrowRight, Activity, Languages, FileQuestion } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl space-y-8 z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
              Medical Reports, <br />
              <span className="text-teal-600">Finally in Plain Language.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
              Upload a medical report and let MedClear AI explain complex medical terminology, highlight values that may need attention, and prepare questions you can discuss with your doctor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/analyze">
                <Button size="lg" className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-lg h-12 px-8">
                  Analyze a Report
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-12 px-8">
                  See How It Works
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative z-10 hidden lg:block">
            {/* Visual representation of the app */}
            <div className="relative rounded-2xl border bg-white shadow-2xl p-6 rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-3 w-3 rounded-full bg-red-400"></div>
                <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                <div className="h-3 w-3 rounded-full bg-green-400"></div>
              </div>
              <div className="space-y-4">
                <div className="h-8 w-1/3 bg-slate-100 rounded"></div>
                <div className="p-4 rounded-lg bg-teal-50 border border-teal-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-slate-700">Hemoglobin</span>
                    <span className="text-amber-600 font-medium bg-amber-50 px-2 py-1 rounded text-sm">Below Range</span>
                  </div>
                  <div className="text-sm text-slate-600">
                    Hemoglobin helps your blood carry oxygen around your body. Your reported level is below the reference range shown on this report.
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-slate-700">Total Cholesterol</span>
                    <span className="text-green-600 font-medium bg-green-50 px-2 py-1 rounded text-sm">Within Range</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative background blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-100/50 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Trust/Safety Banner */}
      <section className="bg-slate-50 border-y py-6 px-4">
        <div className="container mx-auto max-w-4xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <ShieldAlert className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-slate-900">Your health matters.</h3>
              <p className="text-sm text-slate-600 max-w-2xl mt-1">
                MedClear AI provides educational explanations only. It does not diagnose conditions, prescribe medication, or replace a qualified healthcare professional.
              </p>
            </div>
          </div>
          <Link href="/safety">
            <Button variant="link" className="text-teal-600 hover:text-teal-700 shrink-0">
              Learn about safety <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Three simple steps to better understand your medical health.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold">1. Upload</h3>
              <p className="text-slate-600">Upload a PDF, JPG, or PNG medical report directly from your device.</p>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold">2. Understand</h3>
              <p className="text-slate-600">AI extracts medical information and explains terminology in everyday language.</p>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <Stethoscope className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold">3. Discuss</h3>
              <p className="text-slate-600">Review important findings and receive useful questions to discuss with your doctor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 bg-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Powerful Features</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Designed to bring clarity to complex medical information.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <Activity className="h-10 w-10 text-teal-600 mb-6" />
              <h3 className="text-2xl font-semibold mb-3">Smart Value Highlights</h3>
              <p className="text-slate-600 mb-6">See important values at a glance with intuitive indicators showing whether a result is within the provided reference range.</p>
              <div className="bg-slate-50 p-4 rounded-lg border text-sm">
                <span className="text-amber-600 font-medium">⚠ Below Range</span> — Hemoglobin (10.2 g/dL)
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <Sparkles className="h-10 w-10 text-teal-600 mb-6" />
              <h3 className="text-2xl font-semibold mb-3">Jargon Buster</h3>
              <p className="text-slate-600 mb-6">Click on any complex medical term to see a simple, easy-to-understand explanation of what it means.</p>
              <div className="bg-slate-50 p-4 rounded-lg border text-sm">
                <span className="font-medium underline decoration-dashed cursor-pointer">Creatinine</span> is a waste product that helps assess kidney function.
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <FileQuestion className="h-10 w-10 text-teal-600 mb-6" />
              <h3 className="text-2xl font-semibold mb-3">Questions for Your Doctor</h3>
              <p className="text-slate-600 mb-6">We generate exactly 3 non-prescriptive, useful questions tailored to your specific report results.</p>
              <div className="bg-slate-50 p-4 rounded-lg border text-sm text-slate-600">
                "What could explain this result?"
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <Languages className="h-10 w-10 text-teal-600 mb-6" />
              <h3 className="text-2xl font-semibold mb-3">Regional Languages</h3>
              <p className="text-slate-600 mb-6">Understand your health in your native language. Read explanations in English, Telugu, Hindi, Tamil, and more.</p>
              <div className="bg-slate-50 p-4 rounded-lg border text-sm font-medium">
                English ⇄ తెలుగు (Telugu)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 bg-teal-900 text-white text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Your report shouldn't feel like a foreign language.
          </h2>
          <p className="text-xl text-teal-100 mb-10 leading-relaxed">
            Understand it. Discuss it. Have informed conversations with your doctor.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/analyze">
              <Button size="lg" className="w-full sm:w-auto bg-white text-teal-900 hover:bg-slate-100 text-lg h-14 px-10">
                Analyze My Report
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10 text-lg h-14 px-10">
                Try Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
