import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Clock, Flame, TrendingUp, ChevronDown } from "lucide-react";
import { EXERCISES } from "@/lib/health";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/exercise")({
  head: () => ({
    meta: [
      { title: "Exercise Recommendation — GlucoSense" },
      { name: "description", content: "Expandable exercise cards with duration, benefits, calories and difficulty." },
    ],
  }),
  component: Exercise,
});

const DIFF: Record<string, string> = {
  Easy: "bg-accent/15 text-accent",
  Moderate: "bg-chart-3/15 text-chart-3",
  Hard: "bg-destructive/15 text-destructive",
};

function Exercise() {
  const [open, setOpen] = useState<string | null>(EXERCISES[0].name);
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Exercise Recommendation</h1>
        <p className="mt-2 text-muted-foreground">Tap a card to see the full plan.</p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {EXERCISES.map((ex) => {
          const isOpen = open === ex.name;
          return (
            <div key={ex.name} className="rounded-2xl glass-card p-5">
              <button
                onClick={() => setOpen(isOpen ? null : ex.name)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="flex items-center gap-3">
                  <span className="text-2xl">{ex.icon}</span>
                  <span className="text-lg font-semibold">{ex.name}</span>
                </span>
                <ChevronDown className={cn("h-5 w-5 transition-transform", isOpen && "rotate-180")} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-2 pt-4 text-sm">
                  <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Duration: <b>{ex.duration}</b></p>
                  <p className="flex items-center gap-2"><Flame className="h-4 w-4 text-primary" /> Calories: <b>{ex.calories}</b></p>
                  <p className="flex items-start gap-2"><TrendingUp className="mt-0.5 h-4 w-4 text-primary" /> {ex.benefits}</p>
                  <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-medium", DIFF[ex.difficulty])}>
                    {ex.difficulty}
                  </span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}