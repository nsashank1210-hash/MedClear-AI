export type FindingStatus = "within_range" | "needs_attention" | "critical" | "unknown";

export interface Finding {
  id: string;
  testName: string;
  value: number | string;
  unit: string;
  referenceRange: string;
  status: FindingStatus;
  simpleExplanation: string;
  jargonExplanation?: string;
  teluguExplanation?: string;
}

export interface ReportData {
  reportType: string;
  date: string;
  summary: string;
  teluguSummary?: string;
  findings: Finding[];
  doctorQuestions: string[];
  safetyNotes: string[];
}

export const demoReportData: ReportData = {
  reportType: "Comprehensive Blood Test (CBC & Lipid Panel)",
  date: "October 24, 2023",
  summary: "This report contains several results within the reference ranges provided by the laboratory. A few values are outside those ranges and may be worth discussing with your healthcare professional.",
  teluguSummary: "ఈ నివేదికలో ప్రయోగశాల అందించిన సాధారణ పరిమితుల్లో ఉన్న కొన్ని ఫలితాలు ఉన్నాయి. కొన్ని విలువలు ఆ పరిమితులకు వెలుపల ఉన్నాయి మరియు మీ ఆరోగ్య సంరక్షణ నిపుణులతో చర్చించడం మంచిది.",
  findings: [
    {
      id: "f1",
      testName: "Hemoglobin",
      value: 10.2,
      unit: "g/dL",
      referenceRange: "12.0 - 15.5",
      status: "needs_attention",
      simpleExplanation: "Hemoglobin helps carry oxygen through your blood. This result is lower than the reference range shown by the laboratory.",
      teluguExplanation: "ఈ నివేదికలో చూపించిన సాధారణ పరిమితి కంటే హీమోగ్లోబిన్ స్థాయి తక్కువగా ఉంది. హీమోగ్లోబిన్ మీ శరీరమంతటా ఆక్సిజన్‌ను మోయడానికి సహాయపడుతుంది.",
      jargonExplanation: "Hemoglobin is an iron-containing protein in red blood cells that carries oxygen to the cells and tissues of the body."
    },
    {
      id: "f2",
      testName: "Total Cholesterol",
      value: 245,
      unit: "mg/dL",
      referenceRange: "< 200",
      status: "critical",
      simpleExplanation: "Total cholesterol is a measure of the different types of cholesterol in your blood. This result is higher than the recommended reference range.",
      jargonExplanation: "Cholesterol is a waxy substance found in your blood that your body needs to build healthy cells, but high levels can increase the risk of heart disease."
    },
    {
      id: "f3",
      testName: "LDL Cholesterol",
      value: 160,
      unit: "mg/dL",
      referenceRange: "< 100",
      status: "critical",
      simpleExplanation: "LDL is often called 'bad cholesterol'. Your level is higher than the provided reference range.",
      jargonExplanation: "Low-density lipoprotein (LDL) cholesterol makes up most of your body's cholesterol. High levels can lead to plaque buildup in your arteries."
    },
    {
      id: "f4",
      testName: "HDL Cholesterol",
      value: 55,
      unit: "mg/dL",
      referenceRange: "> 40",
      status: "within_range",
      simpleExplanation: "HDL is often called 'good cholesterol'. Your level is within the healthy reference range.",
      jargonExplanation: "High-density lipoprotein (HDL) cholesterol absorbs cholesterol in the blood and carries it back to the liver to be flushed from the body."
    },
    {
      id: "f5",
      testName: "Glucose (Fasting)",
      value: 92,
      unit: "mg/dL",
      referenceRange: "70 - 99",
      status: "within_range",
      simpleExplanation: "This measures your blood sugar levels after fasting. Your result is within the provided reference range.",
      jargonExplanation: "Glucose is the main type of sugar in the blood and is the major source of energy for the body's cells."
    },
    {
      id: "f6",
      testName: "Platelets",
      value: 250,
      unit: "x10^3/uL",
      referenceRange: "150 - 450",
      status: "within_range",
      simpleExplanation: "Platelets help your blood clot. Your count is within the expected reference range.",
      jargonExplanation: "Platelets (thrombocytes) are colorless blood cells that help blood clot. Platelets stop bleeding by clumping and forming plugs in blood vessel injuries."
    },
    {
      id: "f7",
      testName: "Creatinine",
      value: 0.9,
      unit: "mg/dL",
      referenceRange: "0.6 - 1.1",
      status: "within_range",
      simpleExplanation: "This is a measure of kidney function. Your result is within the normal reference range provided.",
      jargonExplanation: "Creatinine is a waste product that is commonly measured to help healthcare professionals assess kidney function."
    }
  ],
  doctorQuestions: [
    "Could you help me understand why my Hemoglobin and Cholesterol results are outside the reference ranges?",
    "Should these results be monitored, or is there a need to repeat the tests?",
    "Are there other results in this report that are important to consider together?"
  ],
  safetyNotes: [
    "Please seek medical attention promptly if you are experiencing severe or concerning symptoms.",
    "This AI explanation cannot determine whether a situation is an emergency."
  ]
};
