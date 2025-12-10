"use client"

import { Trash2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Meal {
  id: string
  name: string
  category: "breakfast" | "lunch" | "dinner" | "snack"
  calories: number
  protein: number
  carbs: number
  fat: number
  grams: number
}

interface Category {
  id: string
  label: string
  emoji: string
}

interface MealSectionProps {
  category: Category
  meals: Meal[]
  onAddMeal: () => void
  onDeleteMeal: (id: string) => void
  isReadOnly?: boolean
}

export default function MealSection({
  category,
  meals,
  onAddMeal,
  onDeleteMeal,
  isReadOnly = false,
}: MealSectionProps) {
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0)

  return (
    <Card className={`p-4 md:p-6 bg-card border border-border ${isReadOnly ? "opacity-80" : ""}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl md:text-3xl">{category.emoji}</span>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-foreground">{category.label}</h3>
            <p className="text-sm text-muted-foreground">
              {totalCalories} cal · {totalProtein.toFixed(1)}g proteine
            </p>
          </div>
        </div>
        {!isReadOnly && (
          <Button onClick={onAddMeal} variant="outline" size="sm" className="text-xs md:text-sm bg-transparent">
            + Aggiungi
          </Button>
        )}
      </div>

      {meals.length > 0 ? (
        <div className="space-y-3">
          {meals.map((meal) => (
            <div
              key={meal.id}
              className="flex items-start justify-between bg-background p-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{meal.name}</p>
                <p className="text-xs text-muted-foreground">
                  {meal.grams}g · {meal.calories} cal
                </p>
                <div className="text-xs text-muted-foreground mt-1">
                  P: {meal.protein.toFixed(1)}g | C: {meal.carbs.toFixed(1)}g | F: {meal.fat.toFixed(1)}g
                </div>
              </div>
              {!isReadOnly && (
                <button
                  onClick={() => onDeleteMeal(meal.id)}
                  className="ml-2 p-2 hover:bg-destructive/10 rounded transition-colors flex-shrink-0"
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground text-center py-4">Nessun pasto aggiunto</p>
      )}
    </Card>
  )
}
