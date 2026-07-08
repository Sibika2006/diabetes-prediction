// Client-side heuristic "AI" model mimicking the Pima diabetes dataset logic.
export interface DiabetesInput {
  pregnancies: number;
  glucose: number;
  bloodPressure: number;
  skinThickness: number;
  insulin: number;
  bmi: number;
  pedigree: number;
  age: number;
}

export type RiskLevel = "Low" | "Medium" | "High";

export interface PredictionResult {
  positive: boolean;
  confidence: number; // 0-100
  probability: number; // 0-1
  risk: RiskLevel;
}

// Logistic-style scoring using clinically-informed weights.
export function predictDiabetes(i: DiabetesInput): PredictionResult {
  const z =
    -8.4 +
    0.035 * i.glucose +
    0.09 * i.bmi +
    0.018 * i.age +
    0.9 * i.pedigree +
    0.12 * i.pregnancies +
    0.006 * i.bloodPressure +
    0.002 * i.insulin +
    0.01 * i.skinThickness;
  const probability = 1 / (1 + Math.exp(-z));
  const positive = probability >= 0.5;
  const confidence = Math.round((positive ? probability : 1 - probability) * 1000) / 10;
  let risk: RiskLevel = "Low";
  if (probability >= 0.66) risk = "High";
  else if (probability >= 0.4) risk = "Medium";
  return { positive, confidence, probability, risk };
}

export interface BmiResult {
  bmi: number;
  category: "Underweight" | "Normal" | "Overweight" | "Obese";
  percent: number; // position on 0-100 bar
}

export function calcBmi(heightCm: number, weightKg: number): BmiResult {
  const h = heightCm / 100;
  const bmi = Math.round((weightKg / (h * h)) * 10) / 10;
  let category: BmiResult["category"] = "Normal";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";
  const percent = Math.max(0, Math.min(100, ((bmi - 10) / (40 - 10)) * 100));
  return { bmi, category, percent };
}

export function calcWaterIntake(weightKg: number): number {
  // ~35 ml per kg
  return Math.round((weightKg * 0.035) * 100) / 100;
}

export const HEALTH_TIPS = [
  "Drink at least 2–3 litres of water every day.",
  "Walk briskly for at least 30 minutes daily.",
  "Avoid sugary drinks and packaged juices.",
  "Fill half your plate with vegetables.",
  "Sleep 7–8 hours for better glucose control.",
  "Choose whole grains over refined carbs.",
  "Check your blood sugar levels regularly.",
  "Manage stress with meditation or breathing exercises.",
  "Limit processed and deep-fried foods.",
  "Maintain a healthy body weight and BMI.",
];

export function randomTips(n = 4): string[] {
  return [...HEALTH_TIPS].sort(() => Math.random() - 0.5).slice(0, n);
}

export const DIET: { key: string; icon: string; items: string[] }[] = [
  { key: "🍏 Eat More", icon: "🍏", items: ["Brown Rice", "Oats", "Ragi", "Green Vegetables", "Whole Grains", "Legumes"] },
  { key: "🚫 Avoid", icon: "🚫", items: ["Soft Drinks", "White Sugar", "Bakery Items", "Chips", "Junk Food"] },
  { key: "🍎 Fruits", icon: "🍎", items: ["Apple", "Guava", "Orange", "Papaya", "Berries"] },
  { key: "🥦 Vegetables", icon: "🥦", items: ["Spinach", "Broccoli", "Cabbage", "Carrot", "Beans"] },
  { key: "🥤 Healthy Drinks", icon: "🥤", items: ["Water", "Buttermilk", "Lemon Water", "Green Tea", "Coconut Water"] },
  { key: "🍳 Breakfast", icon: "🍳", items: ["Oats", "Idli", "Dosa", "Ragi Porridge", "Boiled Eggs"] },
  { key: "🍛 Lunch", icon: "🍛", items: ["Brown Rice", "Chapati", "Dal", "Vegetable Curry", "Salad"] },
  { key: "🌙 Dinner", icon: "🌙", items: ["Chapati", "Vegetable Soup", "Grilled Paneer", "Salad"] },
  { key: "🥜 Healthy Snacks", icon: "🥜", items: ["Roasted Nuts", "Sprouts", "Apple", "Cucumber", "Unsweetened Yogurt"] },
];

export interface Exercise {
  name: string;
  icon: string;
  duration: string;
  benefits: string;
  calories: string;
  difficulty: "Easy" | "Moderate" | "Hard";
}

export const EXERCISES: Exercise[] = [
  { name: "Walking", icon: "🚶", duration: "30–45 min", benefits: "Improves insulin sensitivity & heart health", calories: "150–200 kcal", difficulty: "Easy" },
  { name: "Running", icon: "🏃", duration: "20–30 min", benefits: "Burns fat & lowers blood sugar fast", calories: "300–400 kcal", difficulty: "Hard" },
  { name: "Yoga", icon: "🧘", duration: "30–60 min", benefits: "Reduces stress & balances hormones", calories: "120–180 kcal", difficulty: "Easy" },
  { name: "Cycling", icon: "🚴", duration: "30–45 min", benefits: "Strengthens legs & improves stamina", calories: "250–350 kcal", difficulty: "Moderate" },
  { name: "Stretching", icon: "🤸", duration: "10–15 min", benefits: "Improves flexibility & circulation", calories: "50–90 kcal", difficulty: "Easy" },
  { name: "Meditation", icon: "🧠", duration: "10–20 min", benefits: "Lowers stress-driven glucose spikes", calories: "20–40 kcal", difficulty: "Easy" },
];

export function riskColor(risk: RiskLevel): string {
  return risk === "High" ? "text-destructive" : risk === "Medium" ? "text-chart-3" : "text-accent";
}