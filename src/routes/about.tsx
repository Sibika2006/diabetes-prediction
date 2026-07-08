import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Info, Activity, Stethoscope, ShieldCheck, Clock } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Diabetes — GlucoSense" },
      { name: "description", content: "What is diabetes, its symptoms, causes, prevention and when to consult a doctor." },
    ],
  }),
  component: About,
});

const CARDS = [
  { icon: Info, title: "What is Diabetes?", body: "Diabetes is a chronic condition where blood glucose levels are too high because the body cannot produce or effectively use insulin." },
  { icon: Activity, title: "Symptoms", body: "Frequent urination, excessive thirst, unexplained weight loss, fatigue, blurred vision and slow-healing wounds." },
  { icon: Stethoscope, title: "Causes", body: "Genetics, obesity, physical inactivity, poor diet, insulin resistance and high blood pressure all increase risk." },
  { icon: ShieldCheck, title: "Prevention", body: "Maintain a healthy weight, exercise regularly, eat balanced meals, limit sugar and get routine check-ups." },
  { icon: Clock, title: "When to Consult a Doctor", body: "See a doctor if you experience persistent symptoms, a high risk prediction, or abnormal blood sugar readings." },
];

function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">About Diabetes</h1>
        <p className="mt-2 text-muted-foreground">Understand the condition to better prevent and manage it.</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {CARDS.map((c, i) => (
          <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl glass-card p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-primary-foreground">
              <c.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{c.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}