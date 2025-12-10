"use client"

import { useState, useEffect } from "react"
import Sidebar from "@/components/meal-tracker/sidebar"
import MainContent from "@/components/meal-tracker/main-content"
import RecipesSuggestions from "@/components/meal-tracker/recipes-suggestions"
import LoginPage from "@/components/auth/login-page"
import ProfilePage from "@/components/auth/profile-page"
import { isBefore, startOfDay, startOfMonth } from "date-fns"

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [currentMonth, setCurrentMonth] = useState<Date>(startOfMonth(new Date()))
  const [isMounted, setIsMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<"tracker" | "recipes" | "profile">("tracker")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const user = localStorage.getItem("user_profile")
    if (user) {
      setIsLoggedIn(true)
    }
  }, [])

  if (!isMounted) return null

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />
  }

  const isReadOnly = isBefore(startOfDay(selectedDate), startOfDay(new Date()))

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        selectedDate={selectedDate}
        currentMonth={currentMonth}
        onDateChange={setSelectedDate}
        onMonthChange={setCurrentMonth}
      />
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card">
          <div className="flex gap-1 p-4 justify-between items-center">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab("tracker")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === "tracker"
                    ? "bg-emerald-600 text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                Tracciamento
              </button>
              <button
                onClick={() => setActiveTab("recipes")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === "recipes"
                    ? "bg-emerald-600 text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                Ricette Consigliate
              </button>
            </div>
            <button
              onClick={() => setActiveTab("profile")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "profile"
                  ? "bg-emerald-600 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Profilo
            </button>
          </div>
        </div>
        {activeTab === "tracker" ? (
          <MainContent selectedDate={selectedDate} isReadOnly={isReadOnly} />
        ) : activeTab === "recipes" ? (
          <RecipesSuggestions key={activeTab} />
        ) : (
          <ProfilePage onLogout={() => setIsLoggedIn(false)} />
        )}
      </div>
    </div>
  )
}
