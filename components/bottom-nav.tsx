"use client"

import { LayoutDashboard, CalendarRange, FileText } from "lucide-react"
import type { TabType } from "./calendar-app"

interface BottomNavProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

const NAV_ITEMS = [
  { id: "dashboard" as const, label: "Visão Geral", icon: LayoutDashboard },
  { id: "planner" as const, label: "Planejador", icon: CalendarRange },
  { id: "calendar" as const, label: "Calendário", icon: FileText },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40">
      <div className="max-w-lg mx-auto">
        <div className="glass-dark mx-3 mb-3 rounded-2xl px-2 py-2 safe-bottom border border-white/10 shadow-2xl">
          <div className="flex items-center justify-around">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all active:scale-95 ${
                    isActive ? "bg-white/15" : "hover:bg-white/5"
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-white" : "text-white/50"}`} />
                  <span
                    className={`text-[10px] font-semibold transition-colors ${
                      isActive ? "text-white" : "text-white/50"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
