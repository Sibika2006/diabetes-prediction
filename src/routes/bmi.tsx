import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calcBmi, type BmiResult } from "@/lib/health";

export const Route = createFileRoute("/bmi")({
  head: () => ({
    meta: [
      { title: "BMI Calculator — GlucoSense" },
      { name: "description", content: "Calculate your Body Mass Index and category with a colorful progress bar." },
    ],
  }),
  component: Bmi,
});

const CAT_COLOR: Record<BmiResult["category"], string> = {
  Underweight: "bg-chart-3",
  Normal: "bg-accent",
  Overweight: "bg-chart-3",
  Obese: "bg-destructive",
};

function Bmi() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const [res, setRes] = useState<BmiResult | null>(null);

  const compute = () => {
    const hn = Number(h), wn = Number(w);
    if (!hn || !wn) return;
    const r = calcBmi(hn, wn);
    setRes(r);
    localStorage.setItem("gs_bmi", String(r.bmi));
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">BMI Calculator</h1>
        <p className="mt-2 text-muted-foreground">Body Mass Index helps assess healthy weight.</p>
      </div>

      <div className="mt-10 rounded-3xl glass-card p-6 md:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="h">Height (cm)</Label>
            <Input id="h" type="number" value={h} onChange={(e) => setH(e.target.value)} placeholder="e.g. 170" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="w">Weight (kg)</Label>
            <Input id="w" type="number" value={w} onChange={(e) => setW(e.target.value)} placeholder="e.g. 68" className="mt-1.5" />
          </div>
        </div>
        <Button onClick={compute} size="lg" className="mt-6 w-full rounded-full gradient-primary text-primary-foreground font-semibold">
          <Calculator className="mr-2 h-5 w-5" /> Calculate BMI
        </Button>

        {res && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">Your BMI</p>
            <p className="text-5xl font-extrabold text-gradient">{res.bmi}</p>
            <p className="mt-1 text-lg font-semibold">{res.category}</p>
            <div className="mt-6 h-4 w-full overflow-hidden rounded-full bg-muted">
              <motion.div initial={{ width: 0 }} animate={{ width: `${res.percent}%` }} transition={{ duration: 0.8 }}
                className={`h-full ${CAT_COLOR[res.category]}`} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Underweight</span><span>Normal</span><span>Overweight</span><span>Obese</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}