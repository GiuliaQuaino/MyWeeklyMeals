"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface UserProfile {
  name: string
  weight: number
  height: number
  dietaryPreferences: string
  intolerances: string[] // added intolerances array
  createdAt: string
}

interface ProfilePageProps {
  onLogout: () => void
}

export default function ProfilePage({ onLogout }: ProfilePageProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<UserProfile | null>(null)

  useEffect(() => {
    const userProfile = localStorage.getItem("user_profile")
    if (userProfile) {
      const parsed = JSON.parse(userProfile)
      if (!parsed.intolerances) {
        parsed.intolerances = []
      }
      setProfile(parsed)
      setFormData(parsed)
    }
  }, [])

  const handleSave = () => {
    if (formData) {
      localStorage.setItem("user_profile", JSON.stringify(formData))
      setProfile(formData)
      setIsEditing(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user_profile")
    onLogout()
  }

  const calculateBMI = () => {
    if (!profile) return 0
    const heightInMeters = profile.height / 100
    return (profile.weight / (heightInMeters * heightInMeters)).toFixed(1)
  }

  const toggleIntolerance = (intolerance: string) => {
    if (!formData) return
    const updated = formData.intolerances.includes(intolerance)
      ? formData.intolerances.filter((i) => i !== intolerance)
      : [...formData.intolerances, intolerance]
    setFormData({ ...formData, intolerances: updated })
  }

  if (!profile || !formData) return null

  const commonIntolerances = ["Glutine", "Lattosio", "Arachidi", "Frutta secca", "Uova", "Pesce", "Crostacei", "Soia"]

  return (
    <div className="flex-1 overflow-auto p-4 md:p-8 bg-background">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Il mio Profilo</h1>
          <p className="text-muted-foreground">Visualizza e modifica i tuoi dati personali</p>
        </div>

        <Card className="p-6">
          <div className="space-y-6">
            {!isEditing ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Nome</p>
                    <p className="text-2xl font-bold text-foreground">{profile.name}</p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Peso</p>
                    <p className="text-2xl font-bold text-foreground">{profile.weight} kg</p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Altezza</p>
                    <p className="text-2xl font-bold text-foreground">{profile.height} cm</p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">BMI</p>
                    <p className="text-2xl font-bold text-foreground">{calculateBMI()}</p>
                  </div>
                </div>

                {profile.dietaryPreferences && (
                  <div className="bg-amber-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Preferenze alimentari</p>
                    <p className="text-lg text-foreground">{profile.dietaryPreferences}</p>
                  </div>
                )}

                {profile.intolerances && profile.intolerances.length > 0 && (
                  <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Intolleranze</p>
                    <div className="flex flex-wrap gap-2">
                      {profile.intolerances.map((intol) => (
                        <span
                          key={intol}
                          className="bg-red-200 text-red-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {intol}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <Button onClick={() => setIsEditing(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    Modifica Profilo
                  </Button>
                  <Button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white">
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <Label htmlFor="edit-name" className="text-sm font-medium">
                    Nome
                  </Label>
                  <Input
                    id="edit-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-weight" className="text-sm font-medium">
                      Peso (kg)
                    </Label>
                    <Input
                      id="edit-weight"
                      type="number"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: Number.parseFloat(e.target.value) || 0 })}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-height" className="text-sm font-medium">
                      Altezza (cm)
                    </Label>
                    <Input
                      id="edit-height"
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: Number.parseFloat(e.target.value) || 0 })}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="edit-dietary" className="text-sm font-medium">
                    Preferenze alimentari
                  </Label>
                  <Input
                    id="edit-dietary"
                    value={formData.dietaryPreferences}
                    onChange={(e) => setFormData({ ...formData, dietaryPreferences: e.target.value })}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium">Intolleranze</Label>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    {commonIntolerances.map((intol) => (
                      <label key={intol} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-muted">
                        <input
                          type="checkbox"
                          checked={formData.intolerances.includes(intol)}
                          onChange={() => toggleIntolerance(intol)}
                          className="w-4 h-4 rounded"
                        />
                        <span className="text-sm text-foreground">{intol}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    Salva Modifiche
                  </Button>
                  <Button
                    onClick={() => setIsEditing(false)}
                    className="bg-muted text-muted-foreground hover:bg-muted/80"
                  >
                    Annulla
                  </Button>
                </div>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
