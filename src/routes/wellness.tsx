import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Droplets, Gauge, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { calcWaterIntake, randomTips } from "@/lib/health";

export const Route = createFileRoute("/wellness")({
  head: () => ({
    meta: [
      { title: "Wellness & Health Score — GlucoSense" },
      { name: "description", content: "Water intake calculator, daily health score dashboard and health tips." },
    ],
  }),
  component: Wellness,
});

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">{value}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
        <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.7 }}
          className={`h-full ${color}`} />
      </div>
    </div>
  );
}

function Wellness() {
  const [weight, setWeight] = useState("");
  const [water, setWater] = useState<number | null>(null);
  const [diet, setDiet] = useState([70]);
  const [exercise, setExercise] = useState([60]);
  const [waterScore, setWaterScore] = useState([65]);
  const [tips, setTips] = useState<string[]>([]);
  const [bmiScore, setBmiScore] = useState(70);

  useEffect(() => {
    setTips(randomTips(5));
    const bmi = Number(localStorage.getItem("gs_bmi"));
    if (bmi) {
      // closeness to ideal BMI (22) mapped to a score
      const s = Math.max(0, Math.round(100 - Math.abs(bmi - 22) * 6));
      setBmiScore(Math.min(100, s));
    }
  }, []);

  const overall = Math.round((bmiScore + diet[0] + exercise[0] + waterScore[0]) / 4);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Wellness Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Track hydration, health score and daily tips.</p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-2 text-xl font-semibold"><Droplets className="h-5 w-5 text-primary" /> Water Intake</h2>
          <div className="mt-4">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 68" className="mt-1.5" />
          </div>
          <Button
            onClick={() => weight && setWater(calcWaterIntake(Number(weight)))}
            className="mt-4 w-full rounded-full gradient-primary text-primary-foreground font-semibold"
          >
            Calculate Water Intake
          </Button>
          {water !== null && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="mt-6 rounded-2xl gradient-accent p-6 text-center text-accent-foreground">
              <Droplets className="mx-auto h-8 w-8" />
              <p className="mt-2 text-3xl font-extrabold">{water} L</p>
              <p className="text-sm opacity-90">recommended daily water intake</p>
            </motion.div>
          )}
        </div>

        <div className="rounded-3xl glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-2 text-xl font-semibold"><Gauge className="h-5 w-5 text-primary" /> Daily Health Score</h2>
          <div className="mt-5 space-y-4">
            <Bar label="BMI Score" value={bmiScore} color="bg-primary" />
            <div>
              <Bar label="Diet Score" value={diet[0]} color="bg-accent" />
              <Slider value={diet} onValueChange={setDiet} max={100} step={1} className="mt-2" />
            </div>
            <div>
              <Bar label="Exercise Score" value={exercise[0]} color="bg-chart-3" />
              <Slider value={exercise} onValueChange={setExercise} max={100} step={1} className="mt-2" />
            </div>
            <div>
              <Bar label="Water Score" value={waterScore[0]} color="bg-primary" />
              <Slider value={waterScore} onValueChange={setWaterScore} max={100} step={1} className="mt-2" />
            </div>
          </div>
          <div className="mt-6 rounded-2xl gradient-primary p-5 text-center text-primary-foreground">
            <p className="text-sm opacity-90">Overall Health Score</p>
            <p className="text-4xl font-extrabold">{overall}/100</p>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl glass-card p-6 md:p-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">💡 Health Tips</h2>
          <Button variant="ghost" size="sm" onClick={() => setTips(randomTips(5))}>
            <RefreshCw className="mr-1 h-4 w-4" /> Shuffle
          </Button>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {tips.map((t) => (
            <div key={t} className="rounded-xl bg-muted/50 px-4 py-3 text-sm font-medium">{t}</div>
          ))}
        </div>
      </div>
    </div>
  );
}