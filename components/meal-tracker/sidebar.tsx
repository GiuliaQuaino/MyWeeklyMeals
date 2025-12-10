"use client"

import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isSameDay, addMonths, subMonths } from "date-fns"
import { it } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface SidebarProps {
  selectedDate: Date
  currentMonth: Date
  onDateChange: (date: Date) => void
  onMonthChange: (date: Date) => void
}

export default function Sidebar({ selectedDate, currentMonth, onDateChange, onMonthChange }: SidebarProps) {
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const daysOfMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getDayColor = (date: Date) => {
    if (isToday(date)) return "bg-emerald-600 text-white ring-2 ring-emerald-400/50"
    if (date < new Date() && !isToday(date)) return "opacity-50 text-muted-foreground"
    return "text-foreground hover:bg-accent"
  }

  return (
    <aside className="w-full sm:w-28 md:w-36 bg-gradient-to-b from-card to-card/80 border-r border-border/50 flex flex-col overflow-hidden">
      {/* Month Navigation */}
      <div className="p-3 md:p-4 border-b border-border/30 sticky top-0 bg-card/95 backdrop-blur">
        <div className="flex items-center justify-between gap-1 mb-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={() => onMonthChange(subMonths(currentMonth, 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-center text-sm md:text-lg font-bold text-foreground flex-1 text-balance min-w-0 tracking-wide">
            {format(currentMonth, "MMMM yyyy", { locale: it }).toUpperCase()}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={() => onMonthChange(addMonths(currentMonth, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="text-xs text-muted-foreground text-center font-medium">Mese completo</div>
      </div>

      {/* Days of Month - Scrollable */}
      <div className="flex flex-row sm:flex-col gap-2 p-3 md:p-4 overflow-x-auto sm:overflow-x-visible overflow-y-auto flex-1">
        {daysOfMonth.map((date) => (
          <button
            key={date.toISOString()}
            onClick={() => onDateChange(date)}
            className={`flex-1 sm:flex-none min-w-14 sm:min-w-full rounded-lg p-2 md:p-3 transition-all duration-200 border ${
              isSameDay(date, selectedDate)
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 ring-2 ring-emerald-400 border-emerald-500"
                : "bg-background/50 border-border/30 hover:bg-background"
            } ${getDayColor(date)}`}
          >
            <div className="flex flex-col items-center gap-0.5 w-full">
              <span className="text-xs font-semibold leading-tight">
                {format(date, "EEE", { locale: it }).toUpperCase().slice(0, 2)}
              </span>
              <span className="text-base md:text-lg font-bold">{format(date, "d")}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-auto p-3 md:p-4 border-t border-border/30 text-xs text-muted-foreground space-y-2">
        <div className="text-center pb-2">
          <p className="font-semibold text-foreground text-xs">💡 Suggerimento</p>
          <p className="text-xs mt-1">Clicca sui giorni per cambiare data</p>
        </div>
      </div>
    </aside>
  )
}
