import { ShieldAlert } from "lucide-react";

export default function SafetyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <ShieldAlert className="h-10 w-10 text-teal-600" />
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Safety & Limitations</h1>
      </div>
      
      <div className="space-y-8 text-slate-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">Not Medical Advice</h2>
          <p>
            MedClear AI is designed strictly as an educational tool to help users understand complex medical terminology found in laboratory reports. <strong>It does not provide medical advice, diagnosis, or treatment recommendations.</strong>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">AI Limitations</h2>
          <p>
            The artificial intelligence powering MedClear AI can make mistakes. It may incorrectly extract values, misinterpret reference ranges, or provide explanations that lack full clinical context. 
          </p>
          <p className="mt-2">
            A single lab value outside a reference range does not necessarily indicate a disease, and conversely, normal lab values do not guarantee the absence of disease. Only a qualified healthcare professional can interpret these results in the context of your complete medical history, symptoms, and physical examination.
          </p>
        </section>

        <section className="bg-amber-50 border border-amber-200 p-6 rounded-xl">
          <h2 className="text-lg font-semibold text-amber-900 mb-2">Emergency Situations</h2>
          <p className="text-amber-800">
            MedClear AI cannot determine if you are experiencing a medical emergency. If you are experiencing severe symptoms, please contact your local emergency services or seek immediate medical attention. Do not delay seeking medical care based on information provided by this application.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">Privacy & Data Security</h2>
          <p>
            We take your privacy seriously. Medical reports contain sensitive Protected Health Information (PHI). MedClear AI processes your document securely to generate explanations and does not store your uploaded files permanently. We recommend only uploading documents you feel comfortable sharing with an automated processing service.
          </p>
        </section>
      </div>
    </div>
  );
}
