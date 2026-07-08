import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DIET } from "@/lib/health";

export const Route = createFileRoute("/diet")({
  head: () => ({
    meta: [
      { title: "Diet Recommendation — GlucoSense" },
      { name: "description", content: "Diabetes-friendly diet: foods to eat, avoid, fruits, vegetables and meal plans." },
    ],
  }),
  component: Diet,
});

function Diet() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Diet Recommendation</h1>
        <p className="mt-2 text-muted-foreground">Tap each section to explore diabetes-friendly food choices.</p>
      </div>

      <div className="mt-8 rounded-3xl glass-card p-4 md:p-6">
        <Accordion type="single" collapsible className="w-full">
          {DIET.map((d) => (
            <AccordionItem key={d.key} value={d.key}>
              <AccordionTrigger className="text-base font-semibold">{d.key}</AccordionTrigger>
              <AccordionContent>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {d.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {it}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}