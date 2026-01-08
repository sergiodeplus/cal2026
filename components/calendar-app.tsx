"use client"

import { useState, useEffect } from "react"
import { Header } from "./header"
import { DashboardTab } from "./dashboard-tab"
import { PlannerTab } from "./planner-tab"
import { CalendarTab } from "./calendar-tab"
import { BottomNav } from "./bottom-nav"
import { InstallPrompt } from "./install-prompt"
import { ServiceWorkerRegistration } from "./sw-registration"

export type TabType = "dashboard" | "planner" | "calendar"

export function CalendarApp() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <>
      <ServiceWorkerRegistration />
      <div
        className={`min-h-screen bg-background transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <div className="max-w-lg mx-auto px-4 safe-top pb-28">
          <Header />

          <main className="mt-6">
            {activeTab === "dashboard" && <DashboardTab key="dashboard" />}
            {activeTab === "planner" && <PlannerTab key="planner" />}
            {activeTab === "calendar" && <CalendarTab key="calendar" />}
          </main>
        </div>

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        <InstallPrompt />
      </div>
    </>
  )
}
