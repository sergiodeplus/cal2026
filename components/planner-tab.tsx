"use client"

import { useState } from "react"
import { Calculator, Check, Calendar } from "lucide-react"
import { schoolData, getDayName } from "@/lib/school-data"

const WEEKDAYS = [
  { value: 1, label: "Seg", short: "S" },
  { value: 2, label: "Ter", short: "T" },
  { value: 3, label: "Qua", short: "Q" },
  { value: 4, label: "Qui", short: "Q" },
  { value: 5, label: "Sex", short: "S" },
]

interface ClassDate {
  date: string
  weekDay: number
  unitName: string
}

export function PlannerTab() {
  const [selectedDays, setSelectedDays] = useState<number[]>([])
  const [results, setResults] = useState<ClassDate[]>([])
  const [showResults, setShowResults] = useState(false)

  const toggleDay = (day: number) => {
    setSelectedDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]))
  }

  const calculateClassDates = () => {
    if (selectedDays.length === 0) return

    const classDates: ClassDate[] = []
    const currentDate = new Date("2026-02-05")
    const endDate = new Date("2026-12-18")

    while (currentDate <= endDate) {
      const dateStr = currentDate.toISOString().split("T")[0]
      const weekDay = currentDate.getDay()
      let isTeachingDay = selectedDays.includes(weekDay)

      if (weekDay === 6 && schoolData.saturdays.includes(dateStr)) {
        isTeachingDay = true
      }
      if (schoolData.holidays.includes(dateStr)) {
        isTeachingDay = false
      }

      if (isTeachingDay) {
        const unit = schoolData.units.find((u) => dateStr >= u.start && dateStr <= u.end)
        classDates.push({
          date: dateStr,
          weekDay,
          unitName: unit?.name || "Extra",
        })
      }
      currentDate.setDate(currentDate.getDate() + 1)
    }

    setResults(classDates)
    setShowResults(true)
  }

  const groupedResults = results.reduce(
    (acc, item) => {
      const month = item.date.substring(0, 7)
      if (!acc[month]) acc[month] = []
      acc[month].push(item)
      return acc
    },
    {} as Record<string, ClassDate[]>,
  )

  const getMonthName = (monthKey: string) => {
    const date = new Date(monthKey + "-01")
    return date.toLocaleDateString("pt-BR", { month: "long" }).replace(/^\w/, (c) => c.toUpperCase())
  }

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="bg-surface rounded-3xl p-5 shadow-sm border border-primary/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-accent">Gerar Dias de Aula</h2>
            <p className="text-xs text-muted-foreground">Feriados e recessos descontados automaticamente</p>
          </div>
        </div>

        <div className="flex justify-between gap-2 mb-5">
          {WEEKDAYS.map((day) => (
            <button
              key={day.value}
              onClick={() => toggleDay(day.value)}
              className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all active:scale-95 ${
                selectedDays.includes(day.value)
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-gray-50 text-muted-foreground hover:bg-gray-100"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  selectedDays.includes(day.value) ? "bg-white/20" : "bg-white"
                }`}
              >
                {selectedDays.includes(day.value) ? <Check className="w-4 h-4" /> : day.short}
              </span>
              <span className="text-[10px] font-semibold">{day.label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={calculateClassDates}
          disabled={selectedDays.length === 0}
          className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all active:scale-[0.98] ${
            selectedDays.length > 0
              ? "bg-primary text-white shadow-lg shadow-primary/30"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Calcular Dias Letivos
        </button>
      </div>

      {showResults && (
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-bold text-accent flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Dias Letivos
            </h3>
            <span className="text-xs bg-secondary text-white px-3 py-1.5 rounded-full font-bold">
              {results.length} aulas
            </span>
          </div>

          <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar pr-1">
            {Object.entries(groupedResults).map(([month, dates]) => (
              <div key={month}>
                <div className="sticky top-0 bg-background py-2 z-10">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wide">
                    {getMonthName(month)} • {dates.length} aulas
                  </h4>
                </div>
                <div className="bg-surface rounded-2xl border border-primary/5 overflow-hidden divide-y divide-gray-50">
                  {dates.map((item) => (
                    <div key={item.date} className="flex items-center justify-between p-3 hover:bg-primary/[0.02]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/5 flex flex-col items-center justify-center">
                          <span className="text-xs font-bold text-primary leading-none">{item.date.split("-")[2]}</span>
                        </div>
                        <span className="text-xs font-semibold text-muted-foreground uppercase">
                          {getDayName(item.weekDay)}
                        </span>
                      </div>
                      <span className="text-[10px] bg-secondary/10 text-accent px-2.5 py-1 rounded-md font-semibold">
                        {item.unitName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
