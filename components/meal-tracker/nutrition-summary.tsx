"use client"

import { Card } from "@/components/ui/card"

interface Meal {
  id: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

interface NutritionSummaryProps {
  meals: Meal[]
}

export default function NutritionSummary({ meals }: NutritionSummaryProps) {
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0)
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.carbs, 0)
  const totalFat = meals.reduce((sum, meal) => sum + meal.fat, 0)

  const calorieGoal = 2000
  const caloriePercentage = Math.min((totalCalories / calorieGoal) * 100, 100)

  const stats = [
    { label: "Calorie", value: totalCalories, goal: calorieGoal, color: "bg-emerald-600" },
    { label: "Proteine", value: `${totalProtein.toFixed(1)}g`, goal: "150g", color: "bg-blue-600" },
    { label: "Carboidrati", value: `${totalCarbs.toFixed(1)}g`, goal: "300g", color: "bg-amber-600" },
    { label: "Grassi", value: `${totalFat.toFixed(1)}g`, goal: "65g", color: "bg-rose-600" },
  ]

  return (
    <Card className="p-4 md:p-6 bg-gradient-to-br from-card to-card border border-border mb-8">
      {/* Calorie Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold text-foreground">Calorie Totali</h2>
          <span className="text-2xl font-bold text-emerald-600">{totalCalories}</span>
        </div>
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 rounded-full transition-all"
            style={{ width: `${caloriePercentage}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          {calorieGoal - totalCalories > 0
            ? `${calorieGoal - totalCalories} calorie rimaste`
            : `${Math.abs(calorieGoal - totalCalories)} calorie in eccesso`}
        </p>
      </div>

      {/* Macronutrients Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.slice(1).map((stat) => (
          <div key={stat.label} className="bg-background p-3 md:p-4 rounded-lg border border-border">
            <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-lg md:text-xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.goal}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
