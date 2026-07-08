import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Brain,
  Calculator,
  Salad,
  Dumbbell,
  Droplets,
  Gauge,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import hero from "@/assets/hero-health.jpg";
import { Button } from "@/components/ui/button";
import { randomTips } from "@/lib/health";

export const Route = createFileRoute("/")({ component: Index });

const features = [
  { to: "/prediction", icon: Brain, title: "AI Prediction", desc: "Estimate diabetes risk from 8 health metrics." },
  { to: "/bmi", icon: Calculator, title: "BMI Calculator", desc: "Know your body mass index & category." },
  { to: "/diet", icon: Salad, title: "Diet Plan", desc: "Foods to eat and avoid, meal by meal." },
  { to: "/exercise", icon: Dumbbell, title: "Exercise", desc: "Workouts with calories & difficulty." },
  { to: "/wellness", icon: Droplets, title: "Water & Score", desc: "Hydration goal and daily health score." },
  { to: "/about", icon: ShieldCheck, title: "About Diabetes", desc: "Symptoms, causes and prevention." },
] as const;

function Index() {
  const tips = randomTips(3);
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary-foreground"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
              <Gauge className="h-3.5 w-3.5" /> Powered by an AI risk model
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              AI Diabetes Prediction System
            </h1>
            <p className="mt-4 max-w-md text-base text-primary-foreground/90 md:text-lg">
              Diabetes affects millions worldwide. Enter your health metrics to
              instantly assess your risk, then get personalized diet, exercise,
              and wellness guidance — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary" className="rounded-full font-semibold">
                <Link to="/prediction">
                  Start Prediction <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-white/40 bg-white/10 text-primary-foreground hover:bg-white/20">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <img
              src={hero}
              alt="Healthcare AI diabetes monitoring illustration"
              width={1536}
              height={1024}
              className="w-full rounded-3xl border border-white/30 shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight">Everything you need</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">
          A complete toolkit to understand and manage your diabetes risk.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to={f.to}
                className="group flex h-full flex-col rounded-2xl glass-card p-6 transition-transform hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-[var(--shadow-glow)]">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Open <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="rounded-3xl gradient-accent p-8 text-accent-foreground md:p-10">
          <h2 className="text-2xl font-bold">💡 Health Tips</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {tips.map((t) => (
              <div key={t} className="rounded-2xl bg-white/15 p-4 text-sm font-medium backdrop-blur">
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
