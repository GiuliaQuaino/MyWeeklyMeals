"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface LoginPageProps {
  onLogin: () => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [name, setName] = useState("")
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [dietaryPreferences, setDietaryPreferences] = useState("")

  const handleLogin = () => {
    if (!name || !weight || !height) {
      alert("Compila tutti i campi obbligatori")
      return
    }

    const userProfile = {
      name,
      weight: Number.parseFloat(weight),
      height: Number.parseFloat(height),
      dietaryPreferences,
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem("user_profile", JSON.stringify(userProfile))
    onLogin()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-emerald-600 mb-2">MyWeeklyMeals</h1>
          <p className="text-muted-foreground">Crea il tuo profilo per iniziare</p>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-sm font-medium">
              Nome
            </Label>
            <Input
              id="name"
              placeholder="Il tuo nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="weight" className="text-sm font-medium">
                Peso (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                placeholder="Es. 70"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="height" className="text-sm font-medium">
                Altezza (cm)
              </Label>
              <Input
                id="height"
                type="number"
                placeholder="Es. 175"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="mt-2"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="dietary" className="text-sm font-medium">
              Preferenze alimentari (opzionale)
            </Label>
            <Input
              id="dietary"
              placeholder="Es. Vegetariano, Vegano, Glutenfree..."
              value={dietaryPreferences}
              onChange={(e) => setDietaryPreferences(e.target.value)}
              className="mt-2"
            />
          </div>

          <Button
            onClick={handleLogin}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 rounded-lg mt-6"
          >
            Inizia
          </Button>
        </div>
      </Card>
    </div>
  )
}
