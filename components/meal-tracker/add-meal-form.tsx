"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

const COMMON_FOODS = [
  { name: "Petto di Pollo", calories: 165, protein: 31, carbs: 0, fat: 3.6, grams: 100 },
  { name: "Uova", calories: 155, protein: 13, carbs: 1.1, fat: 11, grams: 100 },
  { name: "Riso Bianco", calories: 130, protein: 2.7, carbs: 28, fat: 0.3, grams: 100 },
  { name: "Pasta", calories: 131, protein: 5, carbs: 25, fat: 1.1, grams: 100 },
  { name: "Pane Integrale", calories: 247, protein: 12.3, carbs: 41, fat: 3.3, grams: 100 },
  { name: "Banana", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, grams: 100 },
  { name: "Mela", calories: 52, protein: 0.3, carbs: 14, fat: 0.2, grams: 100 },
  { name: "Broccoli", calories: 34, protein: 2.8, carbs: 7, fat: 0.4, grams: 100 },
  { name: "Yogurt Greco", calories: 59, protein: 10, carbs: 3.3, fat: 0.4, grams: 100 },
  { name: "Salmone", calories: 208, protein: 20, carbs: 0, fat: 13, grams: 100 },
]

interface AddMealFormProps {
  onAddMeal: (
    name: string,
    calories: number,
    protein: number,
    carbs: number,
    fat: number,
    grams: number,
    category: string,
  ) => void
  onCancel: () => void
}

export default function AddMealForm({ onAddMeal, onCancel }: AddMealFormProps) {
  const [name, setName] = useState("")
  const [grams, setGrams] = useState("100")
  const [calories, setCalories] = useState("")
  const [protein, setProtein] = useState("")
  const [carbs, setCarbs] = useState("")
  const [fat, setFat] = useState("")
  const [category, setCategory] = useState("breakfast")

  const handleQuickAdd = (food: (typeof COMMON_FOODS)[0]) => {
    const gramsValue = Number.parseFloat(grams) || 100
    const multiplier = gramsValue / food.grams

    onAddMeal(
      food.name,
      food.calories * multiplier,
      food.protein * multiplier,
      food.carbs * multiplier,
      food.fat * multiplier,
      gramsValue,
      category,
    )
  }

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !calories || !protein || !carbs || !fat) return

    onAddMeal(
      name,
      Number.parseFloat(calories),
      Number.parseFloat(protein),
      Number.parseFloat(carbs),
      Number.parseFloat(fat),
      Number.parseFloat(grams) || 100,
      category,
    )
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-foreground">Aggiungi Pasto</h2>
        <button onClick={onCancel} className="p-1 hover:bg-muted rounded">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Category Selection */}
      <div className="mb-4">
        <label className="text-sm font-semibold text-foreground mb-2 block">Categoria</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
        >
          <option value="breakfast">Colazione</option>
          <option value="lunch">Pranzo</option>
          <option value="dinner">Cena</option>
          <option value="snack">Spuntini</option>
        </select>
      </div>

      {/* Quick Add Foods */}
      <div className="mb-6">
        <label className="text-sm font-semibold text-foreground mb-3 block">Alimenti Comuni</label>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {COMMON_FOODS.map((food) => (
            <button
              key={food.name}
              onClick={() => handleQuickAdd(food)}
              className="w-full text-left px-3 py-2 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors"
            >
              <p className="font-medium text-foreground text-sm">{food.name}</p>
              <p className="text-xs text-muted-foreground">{food.calories} cal</p>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-border my-4" />

      {/* Custom Food Form */}
      <form onSubmit={handleCustomSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-foreground mb-1 block">Nome Alimento</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="es. Petto di Pollo"
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-semibold text-foreground mb-1 block">Grammi</label>
            <input
              type="number"
              value={grams}
              onChange={(e) => setGrams(e.target.value)}
              placeholder="100"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-1 block">Calorie</label>
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-semibold text-foreground mb-1 block">Proteine (g)</label>
            <input
              type="number"
              value={protein}
              onChange={(e) => setProtein(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-1 block">Carbs (g)</label>
            <input
              type="number"
              value={carbs}
              onChange={(e) => setCarbs(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-1 block">Grassi (g)</label>
            <input
              type="number"
              value={fat}
              onChange={(e) => setFat(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button onClick={onCancel} variant="outline" className="flex-1 bg-transparent">
            Annulla
          </Button>
          <Button onClick={handleCustomSubmit} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white">
            Aggiungi
          </Button>
        </div>
      </form>
    </div>
  )
}
