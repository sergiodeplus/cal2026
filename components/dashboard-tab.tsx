"use client"

import { useState, useEffect } from "react"
import { CalendarDays, ChevronRight, Clock, Target } from "lucide-react"
import { schoolData, getCurrentUnit, formatDateShort, getMonthNameShort, calculateDaysDiff } from "@/lib/school-data"

export function DashboardTab() {
  const [todayStr, setTodayStr] = useState("")

  useEffect(() => {
    setTodayStr(new Date().toISOString().split("T")[0])
  }, [])

  const currentUnit = getCurrentUnit(todayStr)
  const nextEvents = schoolData.events
    .filter((e) => e.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3)

  const getUnitProgress = () => {
    if (!currentUnit) return { percentage: 0, daysLeft: 0 }
    const start = new Date(currentUnit.start)
    const end = new Date(currentUnit.end)
    const today = new Date(todayStr)
    const totalDuration = end.getTime() - start.getTime()
    const elapsed = today.getTime() - start.getTime()
    const percentage = Math.max(0, Math.min(100, (elapsed / totalDuration) * 100))
    const daysLeft = Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return { percentage, daysLeft }
  }

  const { percentage, daysLeft } = getUnitProgress()

  const getStatusInfo = () => {
    if (currentUnit) {
      return {
        label: currentUnit.name,
        sublabel: `${daysLeft} dias restantes`,
        color: "bg-secondary",
        icon: Target,
      }
    }
    if (todayStr < schoolData.units[0].start) {
      return {
        label: "Pré-Ano Letivo",
        sublabel: "Aguardando início",
        color: "bg-primary",
        icon: Clock,
      }
    }
    return {
      label: "Ano Encerrado",
      sublabel: "Boas férias!",
      color: "bg-green-500",
      icon: CalendarDays,
    }
  }

  const status = getStatusInfo()
  const StatusIcon = status.icon

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="bg-surface rounded-3xl p-5 shadow-sm border border-primary/5 overflow-hidden relative">
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/5 rounded-full" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-secondary/5 rounded-full" />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 ${status.color} text-white text-xs font-bold px-3 py-1.5 rounded-full`}
              >
                <StatusIcon className="w-3.5 h-3.5" />
                {status.label}
              </span>
              <h2 className="text-2xl font-extrabold text-accent mt-3">{status.sublabel}</h2>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-primary">{Math.round(percentage)}%</span>
              <p className="text-xs text-muted-foreground font-medium">concluído</p>
            </div>
          </div>

          <div className="relative">
            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary to-primary-dark h-3 rounded-full transition-all duration-1000 ease-out relative"
                style={{ width: `${percentage}%` }}
              >
                <div className="absolute inset-0 animate-shimmer" />
              </div>
            </div>
            <div className="flex justify-between text-xs font-medium text-muted-foreground mt-2">
              <span>{currentUnit ? formatDateShort(currentUnit.start) : "--"}</span>
              <span>{currentUnit ? formatDateShort(currentUnit.end) : "--"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {schoolData.units.map((unit) => (
          <div
            key={unit.id}
            className={`bg-surface rounded-2xl p-3 text-center border transition-all ${
              currentUnit?.id === unit.id ? "border-primary shadow-md shadow-primary/10" : "border-primary/5"
            }`}
          >
            <span className="text-2xl font-extrabold text-primary">{unit.days}</span>
            <p className="text-[10px] font-semibold text-muted-foreground mt-0.5">{unit.name}</p>
            {currentUnit?.id === unit.id && <div className="w-1.5 h-1.5 bg-secondary rounded-full mx-auto mt-2" />}
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="font-bold text-accent flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-primary" />
            Próximos Marcos
          </h3>
          <span className="text-xs text-muted-foreground font-medium">{nextEvents.length} eventos</span>
        </div>

        <div className="bg-surface rounded-2xl border border-primary/5 overflow-hidden divide-y divide-gray-50">
          {nextEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground italic p-4 text-center">Nenhum evento próximo.</p>
          ) : (
            nextEvents.map((evt, idx) => (
              <div
                key={evt.date}
                className="flex items-center gap-4 p-4 hover:bg-primary/[0.02] transition-colors"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex flex-col items-center justify-center">
                  <span className="text-sm font-bold text-primary leading-none">{evt.date.split("-")[2]}</span>
                  <span className="text-[9px] font-semibold text-primary/70 uppercase">
                    {getMonthNameShort(evt.date)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-accent text-sm truncate">{evt.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Faltam {calculateDaysDiff(todayStr, evt.date)} dias
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
