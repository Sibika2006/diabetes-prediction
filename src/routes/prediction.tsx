import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Loader2, FileDown, CheckCircle2, AlertTriangle } from "lucide-react";
import jsPDF from "jspdf";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  predictDiabetes,
  calcWaterIntake,
  type PredictionResult,
  type DiabetesInput,
} from "@/lib/health";

export const Route = createFileRoute("/prediction")({
  head: () => ({
    meta: [
      { title: "Diabetes Prediction — GlucoSense" },
      { name: "description", content: "Enter your health metrics to predict diabetes risk with confidence and risk level." },
    ],
  }),
  component: Prediction,
});

const FIELDS: { key: keyof DiabetesInput; label: string; placeholder: string; step?: string }[] = [
  { key: "pregnancies", label: "Pregnancies", placeholder: "e.g. 2" },
  { key: "glucose", label: "Glucose (mg/dL)", placeholder: "e.g. 120" },
  { key: "bloodPressure", label: "Blood Pressure (mmHg)", placeholder: "e.g. 70" },
  { key: "skinThickness", label: "Skin Thickness (mm)", placeholder: "e.g. 20" },
  { key: "insulin", label: "Insulin (mu U/ml)", placeholder: "e.g. 80" },
  { key: "bmi", label: "BMI", placeholder: "e.g. 25.4", step: "0.1" },
  { key: "pedigree", label: "Diabetes Pedigree Function", placeholder: "e.g. 0.45", step: "0.01" },
  { key: "age", label: "Age", placeholder: "e.g. 35" },
];

const RISK_STYLE = {
  Low: { badge: "bg-accent text-accent-foreground", label: "🟢 Low Risk" },
  Medium: { badge: "bg-chart-3 text-white", label: "🟡 Medium Risk" },
  High: { badge: "bg-destructive text-destructive-foreground", label: "🔴 High Risk" },
} as const;

function Prediction() {
  const [name, setName] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [used, setUsed] = useState<DiabetesInput | null>(null);

  const set = (k: string, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const handlePredict = () => {
    const missing = FIELDS.filter((f) => values[f.key] === undefined || values[f.key] === "");
    if (missing.length) {
      toast.error("Please fill in all fields before predicting.");
      return;
    }
    const input = Object.fromEntries(
      FIELDS.map((f) => [f.key, Number(values[f.key])]),
    ) as unknown as DiabetesInput;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const r = predictDiabetes(input);
      setResult(r);
      setUsed(input);
      setLoading(false);
      localStorage.setItem("gs_bmi", String(input.bmi));
      localStorage.setItem("gs_prediction", JSON.stringify(r));
      toast.success("Prediction complete!");
    }, 1400);
  };

  const downloadPdf = () => {
    if (!result || !used) return;
    const doc = new jsPDF();
    const line = (t: string, y: number, size = 12, bold = false) => {
      doc.setFontSize(size);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.text(t, 20, y);
    };
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 210, 28, "F");
    doc.setTextColor(255);
    line("GlucoSense — Diabetes Health Report", 18, 16, true);
    doc.setTextColor(20);
    let y = 42;
    line(`Patient Name: ${name || "N/A"}`, y, 12, true); y += 9;
    line(`Date: ${new Date().toLocaleString()}`, y); y += 12;
    line("Prediction Result", y, 14, true); y += 9;
    line(`Result: ${result.positive ? "Positive (Diabetes likely)" : "Negative (Low likelihood)"}`, y); y += 8;
    line(`Confidence: ${result.confidence}%`, y); y += 8;
    line(`Risk Level: ${result.risk}`, y); y += 8;
    line(`BMI: ${used.bmi}`, y); y += 8;
    line(`Recommended Water Intake: ${calcWaterIntake(used.bmi * 2.5)} L/day`, y); y += 12;
    line("Diet Recommendation", y, 14, true); y += 9;
    line("Eat more: whole grains, vegetables, fruits, legumes.", y); y += 8;
    line("Avoid: sugary drinks, refined sugar, junk & fried food.", y); y += 12;
    line("Exercise Plan", y, 14, true); y += 9;
    line("30-45 min brisk walking daily + yoga & stretching.", y); y += 12;
    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text("For educational purposes only. Consult a doctor for medical advice.", 20, 285);
    doc.save(`GlucoSense-Report-${name || "patient"}.pdf`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Diabetes Prediction</h1>
        <p className="mt-2 text-muted-foreground">Enter the patient's health metrics for an AI-based risk assessment.</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl glass-card p-6 md:p-8">
          <div className="mb-5">
            <Label htmlFor="name">Patient Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="mt-1.5" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.key}>
                <Label htmlFor={f.key}>{f.label}</Label>
                <Input
                  id={f.key}
                  type="number"
                  step={f.step ?? "1"}
                  value={values[f.key] ?? ""}
                  onChange={(e) => set(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  className="mt-1.5"
                />
              </div>
            ))}
          </div>
          <Button onClick={handlePredict} disabled={loading} size="lg" className="mt-6 w-full rounded-full gradient-primary text-primary-foreground text-base font-semibold">
            {loading ? (
              <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing…</>
            ) : (
              <><Activity className="mr-2 h-5 w-5" /> Predict Diabetes</>
            )}
          </Button>
        </div>

        <div className="flex flex-col">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div key="load" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="grid flex-1 place-items-center rounded-3xl glass-card p-10">
                <div className="text-center">
                  <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                  <p className="mt-4 font-medium text-muted-foreground">Running AI model…</p>
                </div>
              </motion.div>
            )}
            {!loading && result && (
              <motion.div key="res" initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className="rounded-3xl glass-card p-8">
                <div className="flex items-center gap-3">
                  {result.positive ? (
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                  ) : (
                    <CheckCircle2 className="h-10 w-10 text-accent" />
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Prediction Result</p>
                    <p className="text-2xl font-bold">{result.positive ? "Positive" : "Negative"}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-muted/60 p-4">
                    <p className="text-xs text-muted-foreground">Confidence</p>
                    <p className="text-2xl font-bold text-primary">{result.confidence}%</p>
                  </div>
                  <div className="rounded-2xl bg-muted/60 p-4">
                    <p className="text-xs text-muted-foreground">Risk Level</p>
                    <Badge className={`mt-1 text-sm ${RISK_STYLE[result.risk].badge}`}>{RISK_STYLE[result.risk].label}</Badge>
                  </div>
                </div>

                <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.round(result.probability * 100)}%` }}
                    transition={{ duration: 0.8 }}
                    className={result.risk === "High" ? "h-full bg-destructive" : result.risk === "Medium" ? "h-full bg-chart-3" : "h-full bg-accent"}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Estimated probability of diabetes: {Math.round(result.probability * 100)}%</p>

                <Button onClick={downloadPdf} variant="outline" className="mt-6 w-full rounded-full">
                  <FileDown className="mr-2 h-4 w-4" /> Download PDF Report
                </Button>
              </motion.div>
            )}
            {!loading && !result && (
              <div className="grid flex-1 place-items-center rounded-3xl border border-dashed border-border p-10 text-center text-muted-foreground">
                <div>
                  <Activity className="mx-auto h-10 w-10 opacity-40" />
                  <p className="mt-3">Fill the form and press <b>Predict Diabetes</b> to see results here.</p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}