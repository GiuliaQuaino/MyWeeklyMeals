"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { it } from "date-fns/locale"
import MealSection from "./meal-section"
import NutritionSummary from "./nutrition-summary"
import AddMealForm from "./add-meal-form"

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

interface MealsData {
  [date: string]: Meal[]
}

const MEAL_CATEGORIES = [
  { id: "breakfast", label: "Colazione", emoji: "🌅" },
  { id: "lunch", label: "Pranzo", emoji: "🍽️" },
  { id: "dinner", label: "Cena", emoji: "🌙" },
  { id: "snack", label: "Spuntini", emoji: "🍎" },
]

interface MainContentProps {
  selectedDate: Date
  isReadOnly?: boolean
}

export default function MainContent({ selectedDate, isReadOnly = false }: MainContentProps) {
  const [meals, setMeals] = useState<MealsData>({})
  const [showForm, setShowForm] = useState(false)

  const dateKey = format(selectedDate, "yyyy-MM-dd")

  // Load meals from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("meals")
    if (saved) {
      try {
        setMeals(JSON.parse(saved))
      } catch (e) {
        console.error("Error loading meals:", e)
      }
    } else {
      // Add sample data for previous days
      const sampleData: MealsData = {
        "2025-12-01": [
          {
            id: "1",
            name: "Cornflakes con latte",
            category: "breakfast",
            calories: 250,
            protein: 8,
            carbs: 45,
            fat: 3,
            grams: 150,
          },
          {
            id: "2",
            name: "Insalata di Quinoa",
            category: "lunch",
            calories: 380,
            protein: 14,
            carbs: 50,
            fat: 12,
            grams: 300,
          },
          {
            id: "3",
            name: "Petto di pollo grigliato",
            category: "dinner",
            calories: 280,
            protein: 45,
            carbs: 0,
            fat: 8,
            grams: 180,
          },
          {
            id: "4",
            name: "Yogurt greco",
            category: "snack",
            calories: 120,
            protein: 15,
            carbs: 8,
            fat: 3,
            grams: 150,
          },
        ],
        "2025-12-02": [
          {
            id: "5",
            name: "Banana e burro di arachidi",
            category: "breakfast",
            calories: 280,
            protein: 10,
            carbs: 35,
            fat: 12,
            grams: 120,
          },
          {
            id: "6",
            name: "Salmone al forno",
            category: "lunch",
            calories: 420,
            protein: 42,
            carbs: 5,
            fat: 24,
            grams: 200,
          },
          {
            id: "7",
            name: "Pasta integrale pomodoro",
            category: "dinner",
            calories: 380,
            protein: 16,
            carbs: 62,
            fat: 8,
            grams: 250,
          },
          {
            id: "101",
            name: "Mandorle tostate",
            category: "snack",
            calories: 160,
            protein: 6,
            carbs: 6,
            fat: 14,
            grams: 30,
          },
        ],
        "2025-12-03": [
          {
            id: "8",
            name: "Smoothie proteico",
            category: "breakfast",
            calories: 300,
            protein: 28,
            carbs: 32,
            fat: 7,
            grams: 400,
          },
          {
            id: "9",
            name: "Panino con tacchino",
            category: "lunch",
            calories: 350,
            protein: 28,
            carbs: 42,
            fat: 8,
            grams: 200,
          },
          {
            id: "102",
            name: "Riso integrale con verdure",
            category: "dinner",
            calories: 340,
            protein: 12,
            carbs: 58,
            fat: 6,
            grams: 280,
          },
          {
            id: "103",
            name: "Mela",
            category: "snack",
            calories: 95,
            protein: 0,
            carbs: 25,
            fat: 0,
            grams: 180,
          },
        ],
        "2025-12-04": [
          {
            id: "104",
            name: "Uova strapazzate con toast",
            category: "breakfast",
            calories: 320,
            protein: 20,
            carbs: 28,
            fat: 14,
            grams: 200,
          },
          {
            id: "105",
            name: "Poke bowl con salmone",
            category: "lunch",
            calories: 480,
            protein: 38,
            carbs: 45,
            fat: 16,
            grams: 350,
          },
          {
            id: "106",
            name: "Ossobuco con polenta",
            category: "dinner",
            calories: 520,
            protein: 42,
            carbs: 38,
            fat: 18,
            grams: 300,
          },
          {
            id: "107",
            name: "Noci e fichi secchi",
            category: "snack",
            calories: 180,
            protein: 5,
            carbs: 18,
            fat: 11,
            grams: 50,
          },
        ],
      }
      setMeals(sampleData)
      localStorage.setItem("meals", JSON.stringify(sampleData))
    }
  }, [])

  // Save meals to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("meals", JSON.stringify(meals))
  }, [meals])

  const todaysMeals = meals[dateKey] || []

  const addMeal = (
    name: string,
    calories: number,
    protein: number,
    carbs: number,
    fat: number,
    grams: number,
    category: string,
  ) => {
    const newMeal: Meal = {
      id: Date.now().toString(),
      name,
      category: category as "breakfast" | "lunch" | "dinner" | "snack",
      calories,
      protein,
      carbs,
      fat,
      grams,
    }

    setMeals((prev) => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), newMeal],
    }))
    setShowForm(false)
  }

  const deleteMeal = (mealId: string) => {
    setMeals((prev) => ({
      ...prev,
      [dateKey]: (prev[dateKey] || []).filter((meal) => meal.id !== mealId),
    }))
  }

  return (
    <main className="flex-1 overflow-auto">
      <div className={`min-h-screen bg-background p-4 md:p-6 ${isReadOnly ? "opacity-75" : ""}`}>
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              {format(selectedDate, "EEEE d MMMM", { locale: it })}
            </h1>
            {isReadOnly && (
              <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                Giorno Passato
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {isReadOnly ? "Visualizza i pasti tracciati" : "Traccia i tuoi pasti e le calorie"}
          </p>
        </div>

        {/* Nutrition Summary */}
        <NutritionSummary meals={todaysMeals} />

        {/* Meal Sections */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          {MEAL_CATEGORIES.map((category) => (
            <MealSection
              key={category.id}
              category={category}
              meals={todaysMeals.filter((m) => m.category === category.id)}
              onAddMeal={() => {
                if (!isReadOnly) setShowForm(true)
              }}
              onDeleteMeal={deleteMeal}
              isReadOnly={isReadOnly}
            />
          ))}
        </div>

        {/* Add Meal Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              <AddMealForm onAddMeal={addMeal} onCancel={() => setShowForm(false)} />
            </div>
          </div>
        )}

        {/* Add Meal Button */}
        {!isReadOnly && (
          <div className="fixed bottom-6 right-6">
            <button
              onClick={() => setShowForm(true)}
              className="w-14 h-14 rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 flex items-center justify-center text-2xl transition-colors"
            >
              +
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
